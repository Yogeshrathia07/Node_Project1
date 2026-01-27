// const express=require('express');
const Contact=require('../model/contact_model');

module.exports.get_contacts=(req,res)=>{
    // res.send('Get all contacts');
    const contactId = req.params.id;
    Contact.findById(contactId)
        .then(contact => {
            if (!contact) {
                return res.status(404).json({ message: 'Contact not found' });
            }
            res.status(200).json(contact);
        })
        .catch(err => {
            res.status(500).json({ message: 'Error retrieving contact', error: err.message });
        });

}

module.exports.update_contact=async (req,res)=>{
    // res.send('Update a contact for id '+req.params.id);
    const get_contact=await Contact.findById(req.params.id);
    if(!get_contact){
        return res.status(404).json({message:'Contact not found'});
    }
    const update_contact=await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.status(200).json({
        message:'Contact updated successfully',
        contact:update_contact
    });
    
}

module.exports.create_contact = async (req, res) => {
    // console.log(req.body);
    // const { Name:name, Email:email } = req.body;
    // console.log('Name:', name);
    // console.log('Email:', email);
    // res.send('Create a contact');
    const { name, email, phone } = req.body;
    try {
        const newContact = new Contact({
            name,
            email,
            phone
        });
        const savedContact = await newContact.save();
        res.status(201).json({
            message: 'Contact created successfully',
            contact: savedContact
        });
    } catch (err) {
        res.status(500).json({
            message: 'Error creating contact',
            error: err.message
        });
    }
};

module.exports.delete_contact=async (req,res)=>{
    // res.send('Delete a contact');
    const contact=await Contact.findById(req.params.id);
    if(!contact){
        return res.status(404).json({message:'Contact not found'});
    }
    await Contact.findByIdAndDelete(req.params.id);
    // await contact.remove();
    res.status(200).json({message:'Contact deleted successfully'});
}