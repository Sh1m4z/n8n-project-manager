import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This fetches data from the function you just tested
    axios.get('/.netlify/functions/getProjects')
      .then(response => {
        setProjects(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching projects:', error);
        setLoading(false);
      });
  }, []); // The empty array ensures this runs only once

  if (loading) {
    return <div>Loading projects...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>My Project Tracker</h1>
        <div className="project-list">
          {projects.length > 0 ? (
            projects.map(project => (
              <div key={project._id} className="project-card">
                <h2>{project.projectName}</h2>
                <p>Project Deadline : {project.deadline}</p>
              </div>
            ))
          ) : (
            <p>No projects found.</p>
          )}
        </div>
      </header>
    </div>
  );
}

export default App;