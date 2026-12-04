import { useState } from 'react'
import { TextField, Button, Stack, Typography } from '@mui/material'

const LoginForm = ({ login }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = event => {
    event.preventDefault()
    login({ username: username, password: password })
    setUsername('')
    setPassword('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2} sx={{ maxWidth: 360 }}>
        <Typography variant="h5">Log in to application</Typography>
        <TextField
          label="username"
          value={username}
          onChange={event => setUsername(event.target.value)}
        />
        <TextField
          label="password"
          type="password"
          value={password}
          onChange={event => setPassword(event.target.value)}
        />
        <Button type="submit" variant="contained">login</Button>
      </Stack>
    </form>
  )
}

export default LoginForm