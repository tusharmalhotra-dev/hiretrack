import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Apply = () => {
    const { id: jobId } = useParams(); // Get jobId from URL
    const { user } = useAuth();
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const applyToJob = async () => {
        setLoading(true);
        setError('');
        setMessage('');

        try {
            const res = await axios.post(`/applications/jobs/${jobId}/apply`);
            setMessage(res.data.message || 'Application submitted successfully!');
        } catch (err) {
            const msg = err?.response?.data?.error || 'Something went wrong';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user?.role !== 'user') {
            setError('Only users can apply to jobs');
        } else {
            applyToJob();
        }
    }, [jobId, user]);

    return (
        <div style={{ maxWidth: '600px', margin: '50px auto', textAlign: 'center' }}>
            <h2>Applying to Job #{jobId}</h2>
            {loading && <p>Submitting your application...</p>}
            {message && <p style={{ color: 'green' }}>{message}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
    );
};

export default Apply; 