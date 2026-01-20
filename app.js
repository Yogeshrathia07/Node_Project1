const express=require('express');
const app=express();

const dotenv=require('dotenv');
dotenv.config();

app.get('/',(req,res)=>{
    res.send('Hello from Express');
});

app.listen(3000,()=>{
    console.log('Server is running on http://localhost:3000');
})