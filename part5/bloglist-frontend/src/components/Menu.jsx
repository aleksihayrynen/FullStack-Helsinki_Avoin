import { Link } from 'react-router-dom'
import { AppBar, Toolbar, Button, Typography } from '@mui/material'

const Menu = ({ user, onLogout }) => (
    <AppBar position="static" sx={{ mb: 1 }}>
        <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
                Blog App
            </Typography>

            <Button color="inherit" component={Link} to="/">blogs</Button>

            {user !== null && (
                <Button color="inherit" component={Link} to="/create">new blog</Button>
            )}

            {user === null ? (
                <Button color="inherit" component={Link} to="/login">login</Button>
            ) : (
                <Button color="inherit" onClick={onLogout}>logout</Button>
            )}
        </Toolbar>
    </AppBar>
)

export default Menu