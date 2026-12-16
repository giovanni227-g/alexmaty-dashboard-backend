import express from 'express'
import upload from '../middleware/upload.js'
import { store } from '../controller/products.controller.js'
import { validateProduct } from '../middleware/products.validation.js'
import { checkJwt, isOwner } from '../middleware/auth.js'

const router = express.Router()

router.post('/', checkJwt, upload.single('image'), validateProduct, store)

export default router
