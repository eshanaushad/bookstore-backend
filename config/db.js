// import and config dotenv
require('dotenv').config();

// import mongoose 
const mongoose = require('mongoose')

dbString = process.env.connectionString

// connect to mongodb database 
mongoose.connect(dbString).then(()=>{
    console.log('connected to MongoDB');
}).catch((err)=>{
    console.log('Error connecting to MongoDB',err);
    
})
