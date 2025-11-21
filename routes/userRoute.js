import express from 'express'
const router = express.Router()
let users = []
router.get('/', (req, res)=>{
    res.json(users)
})
router.get('/:id', (req, res)=>{
    const user = users.find(u => u.id == req.params.id)
    if(!user) return res.status(404).send('user not found')
    res.json(user)
})
router.post('/', (req, res)=>{
    users.push({
        ...req.body,
        id: users.length == 0 ? 0 : users[users.length - 1].id + 1
    })
    res.status(201).send('user created')
})
router.put('/:id', (req, res)=>{
    users = users.map(u => u.id == req.params.id ? {...u , ...req.body} : u)
    res.send('user updated')
})
router.delete('/:id', (req, res)=>{
    users = users.filter(u => u.id != req.params.id)
    res.send('user deleted')
})
export default router