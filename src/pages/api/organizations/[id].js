import { handleDefault } from 'lib/apiUtils'
import { deleteOrganization, fetchOrganization, updateOrganization } from 'models/organization'

const ALLOWED_METHODS = ['GET', 'POST', 'DELETE']

async function handleGet (req, res) {
  const { query: { id } } = req
  const organization = await fetchOrganization(id)

  // TODO: Send the right status code according the operation result
  res.status(200).json(organization)
}

async function handlePost (req, res) {
  const { query: { id }, body } = req
  await updateOrganization(id, body)
  const organization = await fetchOrganization(id)

  // TODO: Send the right status code according the operation result
  res.status(200).json(organization)
}

async function handleDelete (req, res) {
  const { query: { id } } = req
  const result = await deleteOrganization(id)
  const success = result.deletedCount === 1

  // TODO: Send the right status code according the operation result
  res.status(200).json({ success })
}

export default async function organizationsHandler (req, res) {
  const { method } = req

  switch (method) {
    case 'GET':
      handleGet(req, res)
      break
    case 'POST':
      handlePost(req, res)
      break
    case 'DELETE':
      handleDelete(req, res)
      break
    default:
      handleDefault(req, res, ALLOWED_METHODS)
  }
}
