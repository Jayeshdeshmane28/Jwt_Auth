const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const app=express();
dotenv.config();
const { connectDb } = require('./config/db');
app.use(cors());
app.use(express.json());
const authRoutes = require('./routes/authRoutes');

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
 
})

app.use('/api/auth', authRoutes);
connectDb()
app.get('/', (req,res)=>{
    res.send("Hello World");
})