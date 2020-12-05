import { connectToDatabase } from '@lib/mongodb'

async function fetchOrganizations (db) {
  const collection = db.collection('organizations')
  return collection.find({}).limit(1000).toArray()
}

async function createOrganization (db, { name }) {
  const collection = db.collection('organizations')
  const document = { name }

  return await collection.insertOne(document)
}

export default async function handler (req, res) {
  const { method, body } = req
  const { db } = await connectToDatabase()

  switch (method) {
    case 'GET':
      // Get data from the database
      res.status(200).json(await fetchOrganizations(db))
      break
    case 'POST':
      // Create a new organization
      res.status(200).json(await createOrganization(db, body))
      break
    default:
      res.setHeader('Allow', ['GET', 'POST'])
      res.status(405).end(`Method ${method} Not Allowed`)
  }
}
