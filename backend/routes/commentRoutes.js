import express from "express"
import Comment from "../models/comment.js"

const router=express.Router();

router.post("/comment",async(req,res)=>{
    try{
        const {name,email,comment}=req.body;
        if(!name || !email || !comment) {
            return res.json({
                success:false,
                message:"Please fill all the feilds"
            })
        }
        const newComment=new Comment({
            name,email,comment
        })
        await newComment.save();
        res.json({
            success:true,
            message:"Your Comment Posted Successfully"
        })
    } catch(error) {
        res.json({
            success:false,
            message:error.message
        })
    }
})

export default router;