import express from 'express'
import User from '../models/UserModel.js'

const router = express.Router()
const userFields = ['name', 'email', 'age', 'role']

const getUserFields = (body) =>
  body && typeof body === 'object' && !Array.isArray(body)
    ? Object.fromEntries(Object.entries(body).filter(([field]) => userFields.includes(field)))
    : null

const notFound = (res) => res.status(404).json({ error: 'User not found' })
const sendUser = (user, res) => user ? res.json(user) : notFound(res)

router.get('/', async (req, res) => res.json(await User.find()))

router.post('/', async (req, res) => {
  const fields = getUserFields(req.body)
  if (!fields) return res.status(400).json({ error: 'Request body must be an object' })
  return res.status(201).json(await User.create(fields))
})

router.route('/:id')
  .get(async (req, res) => sendUser(await User.findById(req.params.id), res))
  .put(async (req, res) => {
    const fields = getUserFields(req.body)
    if (!fields || !Object.keys(fields).length) {
      return res.status(400).json({ error: 'Provide at least one valid user field' })
    }

    return sendUser(await User.findByIdAndUpdate(req.params.id, fields, {
      new: true,
      runValidators: true
    }), res)
  })
  .delete(async (req, res) => {
    const user = await User.findByIdAndDelete(req.params.id)
    return user ? res.status(204).end() : notFound(res)
  })

router.use((error, req, res, next) =>
  ['ValidationError', 'CastError'].includes(error.name)
    ? res.status(400).json({ error: error.message })
    : next(error)
)

export default router

