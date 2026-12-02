// @ts-check
const { test, expect, beforeEach, describe } = require('@playwright/test')

//test1 Tee testi, joka varmistaa, että sovellus näyttää oletusarvoisesti kirjautumislomakkeen.



describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      }
    })

    await page.goto('http://localhost:5173')
  })

  test('Login form is shown', async ({ page }) => {
    // ...
  })
})


//test2 Tee testit kirjautumiselle. Testaa sekä onnistunut että epäonnistunut kirjautuminen. 
// Luo testejä varten käyttäjä beforeEach-lohkossa.
describe('Login', () => {
  test('succeeds with correct credentials', async ({ page }) => {
    // ...
  })

  test('fails with wrong credentials', async ({ page }) => {
    // ...
  })
})

// test3  Tee testi, joka varmistaa, että kirjautunut käyttäjä pystyy luomaan blogin.

describe('When logged in', () => {
  beforeEach(async ({ page }) => {
    // ...
  })

  test('a new blog can be created', async ({ page }) => {
    // ...
  })
})


//test 4 Tee testi, joka varmistaa, että blogia voi likettää.

//test 5 Tee testi, joka varmistaa, että blogin lisännyt käyttäjä voi poistaa blogin.

//test 6 Tee testi, joka varmistaa, että blogit järjestetään likejen mukaiseen järjestykseen, eniten likejä saanut blogi ensin.