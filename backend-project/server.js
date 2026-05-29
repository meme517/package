
const express= require('express');
const mongooose =require ('mongoose');
const cors =require('cors');
const { default: mongoose } = require('mongoose');
const PORT= process.env.PORT;
require('dotenv').config();

const app= express();
//Middlewares
app .use(cors());
app.use(express.json());

//MongoDb connection
mongoose.connect(process.env.MONGODB_URI)
.then(async()=>{
    console.log('Connected to MongoDB')
    
 app.listen(PORT,()=>{
    console.log(`Server is runnign on port${PORT}`);
 }) ;  
})
.catch(err =>{
    console.error('Error connecting to MongoDB', err);
});