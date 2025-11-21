import express from 'express'

const router = express.Router()

let products = []

// Get all products
router.get('/', (req, res) => {
    res.json(products)
})

// Get a single product by id
router.get('/:id', (req, res) => {
    const { id } = req.params
    const product = products.find(p => p.id === id)
    if (!product) return res.status(404).json({ error: 'Product not found' })
    res.json(product)
})

// Create a new product
router.post('/', (req, res) => {
    const { name, price, description } = req.body || {}
    if (!name || typeof name !== 'string') {
        return res.status(400).json({ error: 'Name is required and must be a string' })
    }
    const numericPrice = Number(price)
    if (Number.isNaN(numericPrice)) {
        return res.status(400).json({ error: 'Price is required and must be a number' })
    }

    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
    const product = { id, name, price: numericPrice, description: description || '' }
    products.push(product)
    res.status(201).json(product)
})

// Update a product by id
router.put('/:id', (req, res) => {
    const { id } = req.params
    const productIndex = products.findIndex(p => p.id === id)
    if (productIndex === -1) return res.status(404).json({ error: 'Product not found' })

    const { name, price, description } = req.body || {}
    if (name !== undefined && typeof name !== 'string') {
        return res.status(400).json({ error: 'Name must be a string' })
    }
    if (price !== undefined && Number.isNaN(Number(price))) {
        return res.status(400).json({ error: 'Price must be a number' })
    }

    const existing = products[productIndex]
    const updated = {
        ...existing,
        name: name !== undefined ? name : existing.name,
        price: price !== undefined ? Number(price) : existing.price,
        description: description !== undefined ? description : existing.description
    }
    products[productIndex] = updated
    res.json(updated)
})

// Delete a product by id
router.delete('/:id', (req, res) => {
    const { id } = req.params
    const productIndex = products.findIndex(p => p.id === id)
    if (productIndex === -1) return res.status(404).json({ error: 'Product not found' })
    const [deleted] = products.splice(productIndex, 1)
    res.json(deleted)
})

export default router