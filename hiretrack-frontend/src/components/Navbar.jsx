import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav style={{
            padding: '1rem',
            background: '#f3f3f3',
            display: 'flex',
            justifyContent: 'space-between'
        }}>
            <div>
                <Link to="/" style={{ marginRight: '1rem' }}>Home</Link>

                {user?.role === 'recruiter' && (
                    <Link to="/recruiter/jobs" style={{ marginRight: '1rem' }}>
                        My Jobs
                    </Link>
                )}
            </div>

            <div>
                {!user ? (
                    <>
                        <Link to="/login" style={{ marginRight: '1rem' }}>Login</Link>
                        <Link to="/signup">Signup</Link>
                    </>
                ) : (
                    <button onClick={handleLogout}>Logout</button>
                )}
            </div>
        </nav>
    );
};

export default Navbar; 