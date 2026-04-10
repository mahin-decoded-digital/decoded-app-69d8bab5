import { Router } from 'express'
import { db } from '../lib/db.js'

const router = Router()

router.get('/', async (req, res) => {
  const items = await db.collection('events').find()
  res.json(items.map(item => ({ ...item, id: item._id })))
})

router.get('/:id', async (req, res) => {
  const item = await db.collection('events').findById(req.params.id)
  if (!item) return res.status(404).json({ error: 'Not found' })
  res.json({ ...item, id: item._id })
})

router.post('/', async (req, res) => {
  const id = await db.collection('events').insertOne(req.body)
  const item = await db.collection('events').findById(id)
  res.status(201).json({ ...item, id: item?._id })
})

router.put('/:id', async (req, res) => {
  const ok = await db.collection('events').updateOne(req.params.id, req.body)
  if (!ok) return res.status(404).json({ error: 'Not found' })
  const item = await db.collection('events').findById(req.params.id)
  res.json({ ...item, id: item?._id })
})

router.delete('/:id', async (req, res) => {
  const ok = await db.collection('events').deleteOne(req.params.id)
  if (!ok) return res.status(404).json({ error: 'Not found' })
  res.json({ success: true })
})

export default router