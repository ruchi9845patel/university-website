import express from "express";
import dotenv from "dotenv"
import connectDB from "./config/db.js";
import cors from "cors"
import contactRoutes from "./routes/contactRoutes.js";
import commentRoutes from "./routes/commentRoutes.js"
import authRoutes from "./routes/authRoutes.js"

dotenv.config();

const app=express();

app.use(express.json());
app.use(cors())

app.get("/",(req,res)=>{
    res.send("university backend is running");
});
app.use("/api",contactRoutes)
app.use("/api",commentRoutes)
app.use("/api/auth",authRoutes)


const PORT = process.env.PORT || 5000;
connectDB();

app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})