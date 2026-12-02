// @ts-check
const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

const testUser = {
  name: 'Playwirght testeeja',
  username: 'Pwright',
  password: 'salainen'
}

const otherUser = {
  name: 'Other Person',
  username: 'other',
  password: 'salainen'
}

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', { data: testUser })
    await request.post('http://localhost:3003/api/users', { data: otherUser })

    await page.goto('http://localhost:5173')
  })

  // 5.17
  test('Login form is shown', async ({ page }) => {
    await expect(page.getByText('Log in to application')).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
  })

  // 5.18
  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, testUser.username, testUser.password)
      await expect(page.getByText(`${testUser.name} logged in`)).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, testUser.username, 'wrongpassword')
      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByText(`${testUser.name} logged in`)).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, testUser.username, testUser.password)
    })

    // 5.19
    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'Playwright blog', 'Ann Tester', 'http://example.com/pw')

      const blog = page.locator('.blog').filter({ hasText: 'Playwright blog' })
      await expect(blog).toBeVisible()
      await expect(blog).toContainText('Ann Tester')
    })

    // 5.20
    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, 'Likeable blog', 'Ann Tester', 'http://example.com/like')

      const blog = page.locator('.blog').filter({ hasText: 'Likeable blog' })
      await blog.getByRole('button', { name: 'view' }).click()
      await expect(blog).toContainText('likes 0')

      await blog.getByRole('button', { name: 'like', exact: true }).click()

      await expect(blog).toContainText('likes 1')
    })

    // 5.21
    test('the user who created a blog can delete it', async ({ page }) => {
      await createBlog(page, 'Blog to delete', 'Ann Tester', 'http://example.com/del')

      const blog = page.locator('.blog').filter({ hasText: 'Blog to delete' })
      await blog.getByRole('button', { name: 'view' }).click()

      // register the dialog handler BEFORE the click that opens it
      page.once('dialog', async dialog => {
        expect(dialog.message()).toContain('Blog to delete')
        await dialog.accept()
      })
      await blog.getByRole('button', { name: 'remove' }).click()

      await expect(page.locator('.blog').filter({ hasText: 'Blog to delete' })).toHaveCount(0)
    })

    // 5.22
    test('only the creator sees the remove button', async ({ page }) => {
      await createBlog(page, 'Private blog', 'Ann Tester', 'http://example.com/own')

      // the creator sees it
      const blog = page.locator('.blog').filter({ hasText: 'Private blog' })
      await blog.getByRole('button', { name: 'view' }).click()
      await expect(blog.getByRole('button', { name: 'remove' })).toBeVisible()

      // switch to another user
      await page.getByRole('button', { name: 'logout' }).click()
      await loginWith(page, otherUser.username, otherUser.password)
      await expect(page.getByText(`${otherUser.name} logged in`)).toBeVisible()

      // the other user does not
      const sameBlog = page.locator('.blog').filter({ hasText: 'Private blog' })
      await sameBlog.getByRole('button', { name: 'view' }).click()
      await expect(sameBlog).toContainText('likes 0')   // details are open
      await expect(sameBlog.getByRole('button', { name: 'remove' })).toHaveCount(0)
    })

    // 5.23
    test('blogs are ordered by likes, most liked first', async ({ page }) => {
      await createBlog(page, 'Blog one', 'Ann', 'http://example.com/1')
      await createBlog(page, 'Blog two', 'Ann', 'http://example.com/2')
      await createBlog(page, 'Blog three', 'Ann', 'http://example.com/3')

      const likeBlog = async (title, times) => {
        const blog = page.locator('.blog').filter({ hasText: title })
        await blog.getByRole('button', { name: 'view' }).click()

        for (let i = 1; i <= times; i++) {
          await blog.getByRole('button', { name: 'like', exact: true }).click()
          await expect(blog).toContainText(`likes ${i}`)
        }
      }

      await likeBlog('Blog one', 1)
      await likeBlog('Blog two', 2)
      await likeBlog('Blog three', 3)

      const blogs = page.locator('.blog')
      await expect(blogs.nth(0)).toContainText('Blog three')
      await expect(blogs.nth(1)).toContainText('Blog two')
      await expect(blogs.nth(2)).toContainText('Blog one')
    })
  })
})