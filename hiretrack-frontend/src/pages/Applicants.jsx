import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Applicants = () => {
    const { id: jobId } = useParams();
    const { user } = useAuth();

    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchApplicants = async () => {
        try {
            const res = await axios.get(`/applications/jobs/${jobId}/applicants`);
            setApplicants(res.data.applications || []);
        } catch (err) {
            const msg = err?.response?.data?.error || 'Failed to fetch applicants';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user?.role !== 'recruiter') {
            setError('Only recruiters can view applicants');
            setLoading(false);
        } else {
            fetchApplicants();
        }
    }, [user, jobId]);

    return (
        <div style={{ maxWidth: '800px', margin: '30px auto' }}>
            <h2>Applicants for Job #{jobId}</h2>
            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p style={{ color: 'red' }}>{error}</p>
            ) : applicants.length === 0 ? (
                <p>No applicants yet.</p>
            ) : (
                applicants.map((app) => (
                    <div key={app.id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '15px' }}>
                        <p><strong>Name:</strong> {app.User?.name}</p>
                        <p><strong>Email:</strong> {app.User?.email}</p>
                        <p><strong>Applied on:</strong> {new Date(app.createdAt).toLocaleDateString()}</p>
                    </div>
                ))
            )}
        </div>
    );
};

export default Applicants; 