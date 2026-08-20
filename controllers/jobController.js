const Jobs = require('../models/jobModel')

exports.addJob = async (req,res) => { 
    console.log("Inside Add Job"); 
    const {title,location,jobType,salary,qualification,experience,description} = req.body
    console.log(title,location,jobType,salary,qualification,experience,description);
    try{
        const existingJob = await Jobs.findOne({title,location})
        if(existingJob){
            res.status(401).json("You have already added the Job")
        }else{
            const newJob = new Jobs({
                title,location,jobType,salary,qualification,experience,description
            })
            await newJob.save()
            res.status(200).json({message:"Job Added",newJob})
        }
    }catch(err){
        res.status(500).json(err)
    }   
}

exports.getJobs=async(req,res)=>{
    try{
        const allJobs = await Jobs.find()
        res.status(200).json(allJobs)
    }
    catch(err){
        res.status(500).json("Error"+err)

    }
}

exports.deleteJob=async(req,res)=>{
    console.log(req.params);
    const {id}=req.params
    try{
        const deletedJob = await Jobs.findByIdAndDelete({_id:id})
        console.log(deletedJob);
        res.status(200).json({message:"Job Deleted",deletedJob})
        
    }
    catch(err){
        res.status(500).json("Error"+err)
    }

}
