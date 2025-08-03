import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import Apply from './pages/Apply';
import MyJobs from './pages/Myjobs.jsx';
import Applicants from './pages/Applicants';
import PrivateRoute from './components/PrivateRoute';

const App = () => {
    return (
        <Router>
            <Navbar />

            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />

                {/* Protected: USER Only */}
                <Route
                    path="/jobs/:id/apply"
                    element={
                        <PrivateRoute allowedRoles={['user']}>
                            <Apply />
                        </PrivateRoute>
                    }
                />

                {/* Protected: RECRUITER Only */}
                <Route
                    path="/recruiter/jobs"
                    element={
                        <PrivateRoute allowedRoles={['recruiter']}>
                            <MyJobs />
                        </PrivateRoute>
                    }
                />

                <Route
                    path="/jobs/:id/applicants"
                    element={
                        <PrivateRoute allowedRoles={['recruiter']}>
                            <Applicants />
                        </PrivateRoute>
                    }
                />

                {/* 404 fallback */}
                <Route path="*" element={<div>404 Not Found</div>} />
            </Routes>
        </Router>
    );
};

export default App; 