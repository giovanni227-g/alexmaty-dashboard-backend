import prisma from '../lib/prisma.js'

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
