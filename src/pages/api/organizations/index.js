import { handleDefault } from 'lib/apiUtils'
import { createOrganization, fetchOrganizations, fetchOrganization } from 'models/organization'

const ALLOWED_METHODS = ['GET', 'POST']

async function handleGet (req, res) {
  const organizations = await fetchOrganizations()

  // TODO: Send the right status code according the operation result
  res.status(200).json(organizations)
}

async function handlePost (req, res) {
  const { body } = req
  const attributes = JSON.parse(body)
  const { insertedId: id } = await createOrganization(attributes)
  const organization = await fetchOrganization(id)

  // TODO: Send the right status code according the operation result
  res.status(200).json(organization)
}

// TODO: Add authorization using Auth0
export default async function handler (req, res) {
  const { method } = req

  switch (method) {
    case 'GET':
      return handleGet(req, res)
    case 'POST':
      return handlePost(req, res)
    default:
      return handleDefault(req, res, ALLOWED_METHODS)
  }
}
