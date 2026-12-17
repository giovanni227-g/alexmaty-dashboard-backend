import prisma from '../lib/prisma.js'

export async function index(req, res) {
  const products = await prisma.product.findMany()
  res.json(products)
}

export async function store(req, res) {
  const { name, brand, quantity } = req.body
  const image = req.file?.filename // puo essere undefined grazie al ? e procedere con l'esecuzione
  const newProduct = await prisma.product.create({
    data: {
      name,
      brand,
      quantity: quantity ? Number(quantity) : undefined,
      image
    }
  })
  res.status(201).json(newProduct)
}
export async function update(req, res) {
  const productId = Number(req.params.id)
  const { name, brand, quantity } = req.body
  const image = req.file?.filename
  const updatedProduct = await prisma.product.update({
    where: { id: productId },
    data: { name, brand, image, quantity: quantity ? Number(quantity) : undefined }
  })
  res.json(updatedProduct)
}
