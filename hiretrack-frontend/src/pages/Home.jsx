import { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState('');
    const [location, setLocation] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const jobsPerPage = 5;

    const fetchJobs = async () => {
        try {
            const res = await axios.get('/jobs');
            setJobs(res.data.jobs || []);
        } catch (err) {
            console.error('Failed to fetch jobs', err);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleApply = (jobId) => {
        navigate(`/jobs/${jobId}/apply`);
    };

    // ✅ Filter Logic
    const filteredJobs = jobs.filter((job) => {
        const titleMatch = job.title.toLowerCase().includes(search.toLowerCase());
        const locationMatch = job.location.toLowerCase().includes(location.toLowerCase());
        return titleMatch && locationMatch;
    });

    // ✅ Pagination Logic
    const indexOfLastJob = currentPage * jobsPerPage;
    const indexOfFirstJob = indexOfLastJob - jobsPerPage;
    const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
    const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

    return (
        <div style={{ maxWidth: '800px', margin: '30px auto' }}>
            <h2>Available Jobs</h2>

            {/* 🔍 Filter Inputs */}
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Search title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ marginRight: '10px' }}
                />
                <input
                    type="text"
                    placeholder="Location..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />
            </div>

            {currentJobs.length === 0 ? (
                <p>No jobs match your search.</p>
            ) : (
                currentJobs.map((job) => (
                    <div key={job.id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '20px' }}>
                        <h3>{job.title}</h3>
                        <p><strong>Location:</strong> {job.location}</p>
                        <p><strong>Posted by:</strong> {job.userName || job.postedBy}</p>
                        <p><strong>Posted:</strong> {new Date(job.createdAt).toLocaleDateString()}</p>
                        {user?.role === 'user' && (
                            <button onClick={() => handleApply(job.id)}>Apply</button>
                        )}
                    </div>
                ))
            )}

            {/* 🔁 Pagination Buttons */}
            {totalPages > 1 && (
                <div style={{ marginTop: '20px' }}>
                    {Array.from({ length: totalPages }, (_, i) => (
                        <button
                            key={i + 1}
                            onClick={() => setCurrentPage(i + 1)}
                            style={{
                                marginRight: '5px',
                                background: currentPage === i + 1 ? '#222' : '#eee',
                                color: currentPage === i + 1 ? '#fff' : '#000',
                                padding: '5px 10px',
                            }}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home; 