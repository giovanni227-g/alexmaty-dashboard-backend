export function validateProduct(req, res, next) {
  const { name, quantity } = req.body ?? {}
  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Il nome è obbligatorio' })
  }
  if (quantity !== undefined && Number.isNaN(Number(quantity))) {
    // Se quantity è presente ma non è un numero restituisce 400, se invece non è presente passa comunque e prisma usa il @default.
    return res.status(400).json({ error: 'La quantità è un numero' })
  }
  next()
}
export function validateProductUpdate(req, res, next) {
  const { name, quantity } = req.body ?? {}
  if (name !== undefined && name.trim() === '') {
    // Il name è facoltativo nella PATCH, ma se presente deve essere una stringa non vuota
    return res.status(400).json({ error: 'Il nome non può essere vuoto' })
  }
  if (quantity !== undefined && Number.isNaN(Number(quantity))) {
    return res.status(400).json({ error: 'La quantità è un numero' })
  }
  next()
}
