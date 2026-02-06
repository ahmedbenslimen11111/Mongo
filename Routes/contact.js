const express=require('express')

const contact = require('../Models/contact')

const contactrouter= express.Router()

contactrouter.post('/addcontact',async(req,res)=>{
     try {

        const found = await contact.findOne({email : req.body.email})

        if (found) {
             return res.status(400).send('Email already exists')
        }

        if(req.body.age < 18){
             return res.status(400).send('lazem akber min 18')
        }

        const newcontactToAdd = new contact(req.body)

        await newcontactToAdd.save()

        res.status(200).send({msg : 'contact added', newcontactToAdd})

    } catch (error) {
        res.status(500).send('Could not add Contact')
    }
})
contactrouter.get('/getcontact',async(req,res)=>{
    try {
        const contacts= await contact.find()
        res.status(200).send({msg : 'Contact list', contacts})
    } catch (error) {
        res.status(500).send('Could not get contacts')
    }
})
contactrouter.get('/getonecontact/:id',async(req,res)=>{
    try {
        const{id}=req.params
        const oneContact=  await contact.findById(id)
        res.status(200).send({msg : 'Contact Details', oneContact})
    } catch (error) {
        res.status(500).send('Could not get Contact')
    }
})
contactrouter.delete('/deletecontact/:id',async(req,res)=>{
    try {
        const{id}=req.params
        await contact.findByIdAndDelete(id)
        res.status(200).send('Contact deleted')
    } catch (error) {
        res.status(500).send('Could not delete contact')        
    }
})
contactrouter.put('/updatecontact/:id',async(req,res)=>{
    try {
        const {id} = req.params
        await contact.findByIdAndUpdate(id, {$set : req.body})
        res.status(200).send('Contact updated')
    } catch (error) {
        res.status(500).send('Could not update Contact')
    }
})
module.exports=contactrouter