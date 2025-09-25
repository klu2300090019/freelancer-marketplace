import React, {useEffect, useState} from 'react';

export default function JobList(){
  const [jobs, setJobs] = useState([]);
  useEffect(()=> {
    fetch('http://localhost:8080/api/jobs')
      .then(r => r.json())
      .then(setJobs)
      .catch(err => console.error(err));
  }, []);
  return (
    <div>
      <h2>Open Jobs</h2>
      {jobs.length===0 ? <p>No jobs found</p> : (
        <ul>
          {jobs.map(j=>(
            <li key={j.id}>
              <strong>{j.title}</strong> — {j.description} (₹{j.budget})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
