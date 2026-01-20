module.exports.get_contacts=(req,res)=>{
    res.send('Get all contacts');
}

module.exports.update_contact=(req,res)=>{
    res.send('Update a contact for id '+req.params.id);
}

module.exports.create_contact=(req,res)=>{
    res.send('Create a contact');
}

module.exports.delete_contact=(req,res)=>{
    res.send('Delete a contact');
}