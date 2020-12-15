
import { connectToDatabase } from 'lib/mongodb'

const COLLECTION_NAME = 'typesDocuments'

async function getCollection () {
  const { db } = await connectToDatabase()
  return db.collection(COLLECTION_NAME)
}

export async function findAll () {
  const collection = await getCollection()

  return collection.find({}).limit(1000).toArray()
}
