import { handleDefault } from 'lib/apiUtils'
import { createOrganization, fetchOrganization } from 'models/organization'

const ALLOWED_METHODS = ['GET', 'POST']

async function handleGet (req, res) {
  const organizations = await fetchOrganization()

  // TODO: Send the right status code according the operation result
  res.status(200).json(organizations)
}

async function handlePost (req, res) {
  const { body } = req
  const { insertedId: id } = await createOrganization(body)
  const organization = await fetchOrganization(id)

  // TODO: Send the right status code according the operation result
  res.status(200).json(organization)
}

export default async function handler (req, res) {
  const { method } = req

  switch (method) {
    case 'GET':
      handleGet(req, res)
      break
    case 'POST':
      handlePost(req, res)
      break
    default:
      handleDefault(req, res, ALLOWED_METHODS)
  }
}
