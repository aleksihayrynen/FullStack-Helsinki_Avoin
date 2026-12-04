const loginWith = async (page, username, password) => {
    await page.getByRole('link', { name: 'login' }).click()
    await page.getByLabel('username').fill(username)
    await page.getByLabel('password').fill(password)
    await page.getByRole('button', { name: 'login', exact: true }).click()
}

const createBlog = async (page, title, author, url) => {
    await page.getByRole('link', { name: 'create new' }).click()
    await page.getByLabel('title').fill(title)
    await page.getByLabel('author').fill(author)
    await page.getByLabel('url').fill(url)
    await page.getByRole('button', { name: 'create', exact: true }).click()

    // wait for the blog in the list, not the notification
    await page.locator('.blog').filter({ hasText: title }).waitFor()
}

const openBlog = async (page, title) => {
    await page.locator('.blog').filter({ hasText: title }).getByRole('link').click()
}

module.exports = { loginWith, createBlog, openBlog }


