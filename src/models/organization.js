import { connectToDatabase } from '@lib/mongodb'

export async function fetchOrganizations () {
  const { db } = await connectToDatabase()
  const collection = db.collection('organizations')

  return collection.find({}).limit(1000).toArray()
}

export async function createOrganization ({ name }) {
  const { db } = await connectToDatabase()
  const collection = db.collection('organizations')
  const document = { name }

  return await collection.insertOne(document)
}

export async function fetchOrganization (id) {
  const { db } = await connectToDatabase()
  const collection = db.collection('organizations')

  return collection.findOne({ _id: id })
}

export async function updateOrganization (id, attributes) {
  const { db } = await connectToDatabase()
  const collection = db.collection('organizations')
  const filter = { _id: id }
  const updateDocument = { $set: { ...attributes } }

  return await collection.updateOne(filter, updateDocument)
}

export async function deleteOrganization (id) {
  const { db } = await connectToDatabase()
  const collection = db.collection('organizations')
  const filter = { _id: id }

  return await collection.deleteOne(filter)
}
