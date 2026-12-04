// @ts-check
const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog, openBlog } = require('./helper')

const testUser = {
  name: 'Playwirght testeeja',
  username: 'Pwright',
  password: 'salainen'
}

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', { data: testUser })

    await page.goto('http://localhost:5173')
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, testUser.username, testUser.password)

      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, testUser.username, 'wrongpassword')

      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByRole('button', { name: 'logout' })).not.toBeVisible()
    })

    describe('When logged in', () => {
      beforeEach(async ({ page }) => {
        await loginWith(page, testUser.username, testUser.password)
      })

      test('a new blog can be created', async ({ page }) => {
        await createBlog(page, 'Playwright blog', 'Ann Tester', 'http://example.com/pw')

        const blog = page.locator('.blog').filter({ hasText: 'Playwright blog' })
        await expect(blog).toBeVisible()
        await expect(blog).toContainText('Ann Tester')
      })

      test('a blog can be liked', async ({ page }) => {
        await createBlog(page, 'Likeable blog', 'Ann Tester', 'http://example.com/like')
        await openBlog(page, 'Likeable blog')

        await expect(page.getByText('0 likes')).toBeVisible()
        await page.getByRole('button', { name: 'like', exact: true }).click()

        await expect(page.getByText('1 likes')).toBeVisible()
      })

      test('the creator can delete a blog', async ({ page }) => {
        await createBlog(page, 'Blog to delete', 'Ann Tester', 'http://example.com/del')
        await openBlog(page, 'Blog to delete')

        // register the dialog handler BEFORE the click that opens it
        page.once('dialog', async dialog => {
          expect(dialog.message()).toContain('Blog to delete')
          await dialog.accept()
        })
        await page.getByRole('button', { name: 'remove' }).click()

        // delete navigates back to the list, where the blog should be gone
        await expect(page.locator('.blog').filter({ hasText: 'Blog to delete' })).toHaveCount(0)
      })
    })
  })
})