import express from 'express'
import upload from '../middleware/upload.js'
import { index, store, update } from '../controller/products.controller.js'
import { validateProduct, validateProductUpdate } from '../middleware/products.validation.js'
import { checkJwt } from '../middleware/auth.js'

const router = express.Router()

router.get('/', index) // Senza checkJwt perchè il catalogo dei prodotti lo possono vedere tutti gli utenti

router.post('/', checkJwt, upload.single('image'), validateProduct, store)

router.patch('/:id', checkJwt, upload.single('image'), validateProductUpdate, update)

export default router
