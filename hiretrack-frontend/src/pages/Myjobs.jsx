import { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const MyJobs = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyJobs = async () => {
    try {
      const res = await axios.get('/jobs/recruiter/jobs');
      setJobs(res.data.jobs);
    } catch (err) {
      console.error('Failed to fetch recruiter jobs', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role !== 'recruiter') return;
    fetchMyJobs();
  }, [user]);

  const viewApplicants = (jobId) => {
    navigate(`/jobs/${jobId}/applicants`);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '30px auto' }}>
      <h2>My Posted Jobs</h2>
      {loading ? (
        <p>Loading...</p>
      ) : jobs.length === 0 ? (
        <p>No jobs posted yet.</p>
      ) : (
        jobs.map((job) => (
          <div key={job.id} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
            <h3>{job.title}</h3>
            <p><strong>Location:</strong> {job.location}</p>
            <p><strong>Posted:</strong> {new Date(job.createdAt).toLocaleDateString()}</p>
            <button onClick={() => viewApplicants(job.id)}>View Applicants</button>
          </div>
        ))
      )}
    </div>
  );
};

export default MyJobs; 