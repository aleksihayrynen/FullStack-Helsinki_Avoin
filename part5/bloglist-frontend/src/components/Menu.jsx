import { Link } from 'react-router-dom'

const Menu = ({ user, onLogout }) => (
    <nav className="menu">
        <Link to="/">blogs</Link>

        {user !== null && <Link to="/create">create new</Link>}

        {user === null ? (
            <Link to="/login">login</Link>
        ) : (
            <span>
                {user.name} logged in <button onClick={onLogout}>logout</button>
            </span>
        )}
    </nav>
)

export default Menu