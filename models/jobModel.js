const mongoose = require('mongoose')
const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    location:{
        type:String,
        required:true,
        unique:true
    },
    jobType:{
        type:String,
        required:true
    },
    salary:{
        type:String,
        required:true
    },
    qualification:{
        type:String,
        required:true,
    },
    experience:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    }

})
module.exports = mongoose.model('Jobs',jobSchema);