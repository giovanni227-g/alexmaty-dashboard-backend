import express from 'express'
import upload from '../middleware/upload.js'
import { store } from '../controller/products.controller.js'
import { validateProduct } from '../middleware/products.validation.js'

const router = express.Router()

router.post('/', upload.single('image'), validateProduct, store)

export default router
