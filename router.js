const express = require('express')
const router = express.Router()
const store = require('./store')
const { validateMember } = require('./validate')

// get members information about the members
router.get('/members' , (req, res) => {
    const members = store.getAll()
    res.json(members)
})

// recieves a new member and saves it 
router.post('/members', (req,res) => {

    const error = validateMember(req.body)
    if (error) return res.status(400).json({ error })

    // pull fields from req.body
    const {name, email, major,role} = req.body
    // build new member object using data model
    const newMember = {
        id : require('crypto').randomUUID(),
        name,
        email,
        major,
        role : role || 'Member',
        points: 0
    }
    store.save(newMember);
    res.status(201).json(newMember);
})
// Get member's info by ID 
router.get('/members/:id', (req,res) => {
    // get the id from the url
    const { id } = req.params
    // look up the member
    const member = store.getById(id)

    if(!member) return res.status(404).json({error : ' Member not found'})
    res.json(member)

})
//Update the member's data
router.put('/members/:id', (req,res) =>{
    //extract their id from the URL
    const { id } = req.params
    // Extract the data from the req.body
    const data = req.body
    // call update function and store result
    const updated = store.update(id,data)
    
    if(!updated) return res.status(404).json({
        error : 'Member not found'
    })
    res.json(updated)
})

//Delete a membver
router.delete('/members/:id', (req,res) => {
    const {id} = req.params
    
    store.remove(id)
    
    
    res.json({message: 'Member deleted'})
})
module.exports = router