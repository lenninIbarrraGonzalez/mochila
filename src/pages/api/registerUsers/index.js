import { handleDefault } from 'lib/apiUtils'
import * as projectModel from 'models/registerUser'

const ALLOWED_METHODS = ['GET', 'POST']

async function handleGet (req, res) {
  const registerUsers = await projectModel.findAll()

  // TODO: Send the right status code according the operation result
  res.status(200).json(registerUsers)
}

async function handlePost (req, res) {
  const { body } = req
  const attributes = JSON.parse(body)
  const { insertedId: id } = await projectModel.create(attributes)
  const registerUser = await projectModel.get(id)

  // TODO: Send the right status code according the operation result
  res.status(200).json(registerUser)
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
