const { MongoClient } = require('mongodb');

const mongoUri = process.env.MONGODB_URI;
const client = new MongoClient(mongoUri);

exports.handler = async (event) => {
  // This function only handles GET requests
  if (event.httpMethod !== 'GET') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    await client.connect();
    const db = client.db('projectTracker');
    const projectsCollection = db.collection('projects');

    // find({}) gets all documents in the collection
    const projects = await projectsCollection.find({}).toArray();

    return {
      statusCode: 200, // 200 OK
      body: JSON.stringify(projects),
    };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Failed to fetch projects' }) };
  } finally {
    await client.close();
  }
};