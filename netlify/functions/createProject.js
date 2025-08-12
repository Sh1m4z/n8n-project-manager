const { MongoClient } = require('mongodb');

// Get your secret connection string from Netlify's environment variables
const mongoUri = process.env.MONGODB_URI;
const client = new MongoClient(mongoUri);

exports.handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  // Check for the secret API key from n8n
  const apiKey = event.headers['x-api-key'];
  if (apiKey !== process.env.N8N_API_KEY) {
    return { statusCode: 401, body: 'Unauthorized' };
  }

  try {
    const projectData = JSON.parse(event.body);
    projectData.createdAt = new Date();
    projectData.status = 'New';

    await client.connect();
    const db = client.db('projectTracker');
    const projectsCollection = db.collection('projects');
    await projectsCollection.insertOne(projectData);

    return {
      statusCode: 201, // "Created"
      body: JSON.stringify({ message: 'Project created successfully' }),
    };

  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Failed to create project' }) };
  } finally {
    await client.close();
  }
};