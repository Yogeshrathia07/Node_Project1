const express=require('express');
const router=express.Router();

const{get_contacts,update_contact,create_contact,delete_contact}=require('../controller/contact_conntroller');
router.get('/',get_contacts);

router.put('/:id',update_contact);

router.post('/',create_contact);

router.delete('/',delete_contact);

module.exports=router;