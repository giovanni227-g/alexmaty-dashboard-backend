import express from 'express'
import upload from '../middleware/upload.js'
import { store } from '../controller/products.controller.js'

const router = express.Router()

router.post('/', upload.single('image'), store)

export default router