const { test, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
require('dotenv').config()

const checkDatabase = async (uri) => {
    const connection = await mongoose
        .createConnection(uri, { family: 4 })
        .asPromise()

    try {
        assert.strictEqual(connection.readyState, 1)

        const result = await connection.db.admin().ping()
        assert.strictEqual(result.ok, 1)
    } finally {
        await connection.close()
    }
}

describe('database test', () => {
    test('development database connects and responds', async () => {
        await checkDatabase(process.env.MONGODB_URI)
    })

    test('test database connects and responds', async () => {
        await checkDatabase(process.env.TEST_MONGODB_URI)
    })
})