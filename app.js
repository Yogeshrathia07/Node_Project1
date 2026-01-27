const express=require('express');
const app=express();

const dotenv=require('dotenv');
dotenv.config();
app.use(express.json());
app.use(express.urlencoded({extended:true}));

const connectDB=require('./config/db_connect');
connectDB();


const api_routes=require('./routes/contact_routes');
const user_routes=require('./routes/user_routes');

app.use('/api/contact',api_routes);
app.use('/api/user',user_routes);

app.get('/',(req,res)=>{
    res.send('Hello from Express');
});

app.listen(3000,()=>{
    console.log('Server is running on http://localhost:3000');
})