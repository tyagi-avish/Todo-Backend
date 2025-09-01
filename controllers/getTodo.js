const mongoose = require('mongoose');

const Todo = require('../models/Todo')

exports.getTodo = async(req,res)=>{
    try{
       // fetch all todo items from DB
       const todos= await Todo.find({});

       //response
       res.status(200).json({
        success:true,
        data:todos,
        message:"Entire todo Data is  fetched "
       })

    }
    catch(err){
        console.error(err);
        res.status(500).json({
            success:false,
            data:err.message,
            message:"Server error"
        })
        
    }
}
exports.getTodoById = async(req,res)=>{
    try{
       // extract todo items basis on id
       const id = req.params.id;
       const todo =  await Todo.findById({_id:id})
       if(!todo){
        return res.status(404).json({
            success:false,
            message:"No Data Found with Given Id" 
        })
       }
       //data found given id 
       res.status(200).json({
        success:true,
        data:todo,
        message:` Todo ${id} data successfully fetched`
       })
       

    }
    catch(err){
        console.error(err);
        res.status(500).json({
            success:false,
            data:err.message,
            message:"Server error"
        })
        
    }
}