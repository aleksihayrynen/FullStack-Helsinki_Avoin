var morgan = require('morgan')
const express = require('express')

const app = express()


app.use(express.json())
app.use(express.static('dist'))
app.use(morgan((tokens, req, res) => {
    return [
        tokens.method(req, res),
        tokens.url(req, res),
        tokens.status(req, res),
        tokens.res(req, res, 'content-length'),
        '-',
        tokens['response-time'](req, res) + ' ms',
        JSON.stringify(req.body)
    ].join(' ');
}));



// const requestLogger = (request, response, next) => {
//     console.log('Method:', request.method)
//     console.log('Path:  ', request.path)
//     console.log('Body:  ', request.body)
//     console.log('---')
//     next()
// }

function getRandomInt(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

let persons = [
    {
        "id": "1",
        "name": "Arto Hellas",
        "number": "040-123456"
    },
    {
        "id": "2",
        "name": "Ada Lovelace",
        "number": "39-44-5323523"
    },
    {
        "id": "3",
        "name": "Dan Abramov",
        "number": "12-43-234345"
    },
    {
        "id": "4",
        "name": "Mary Poppendieck",
        "number": "39-23-6423122"
    }
]

// app.get('/', (request, response) => {
//     response.send('<h1>This phonebook ;D</h1>')
// })

app.get('/info', (request, response) => {
    const time = new Date()
    const amount = persons.length

    console.log('time:', time, 'amount:', amount)

    response.send(
        `<p>Phonebook has info for ${amount} people</p>
         <p>${time}</p>`
    )
})

app.get('/api/persons', (request, response) => {
    response.json(persons)
})

app.delete('/api/persons/:id', (request, response) => {
    const id = request.params.id
    const person = persons.find(p => p.id === id)

    if (!person) {
        return response.status(404).end()
    }

    persons = persons.filter(p => p.id !== id)
    response.status(204).end()
})

app.get('/api/persons/:id', (request, response) => {
    const id = request.params.id
    const person = persons.find(person => person.id === id)

    if (!person) {
        return response.status(404).end()
    }
    else {
        response.json(person)
    }


})

app.put('/api/persons/:id', (request, response) => {
    const id = request.params.id
    const body = request.body

    if (!body.name || !body.number) {
        return response.status(400).json({ error: 'name or number missing' })
    }

    const existing = persons.find(p => p.id === id)
    if (!existing) {
        return response.status(404).end()
    }

    const updated = { ...existing, name: body.name, number: body.number }
    persons = persons.map(p => p.id === id ? updated : p)
    response.json(updated)
})

app.post('/api/persons', (request, response) => {
    const body = request.body

    if (!body.name || !body.number) {
        return response.status(400).json({
            error: 'name or number missing'
        })
    }

    if (persons.some(person => person.name === body.name)) {
        return response.status(400).json({
            error: 'name must be unique'
        })
    }

    const personObject = {
        name: body.name,
        number: body.number,
        id: String(getRandomInt(1, 10000000))
    }

    persons = persons.concat(personObject)

    response.json(personObject)
})

const unknownEndpoint = (request, response) => {
    response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)


const PORT = 3001
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

