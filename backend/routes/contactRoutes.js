import express from "express";
import Contact from "../models/contact.js";

const router=express.Router();

router.post("/contact",async(req,res)=>{
   try {
     const {name,subject,email,message}=req.body;
     if (!name || !email || !subject || !message) {
    return res.status(400).json({
        success: false,
        message: "Please fill all the fields"
    });
}
     const newContact=new Contact({
        name,email,message,subject
     });
     await newContact.save()
     res.status(201).json({
        success:true,
        message:"message submitted sucessfully"
     })
   } catch(error) {
    res.json({
    success: false,
    message: error.message
});
   }
})

export default router;