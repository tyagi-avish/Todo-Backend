const express = require('express');
const app = express();

//load config from env file
require('dotenv').config();
const PORT = process.env.PORT  || 3000;


//middleware to parse json request body
app.use(express.json());

//import routes from todo API

const todoRoutes = require('./routes/todos');

//mount  the Todo API routes 
app.use("/api/v1",todoRoutes);

// server start
app.listen(PORT,()=>{
    console.log(`server startes succesfully at ${PORT}`);
})

//connect to the database

const dbConnect = require('./config/database');
dbConnect();

//default Route

app.get('/',(req,res)=>{
    res.send("<h1>This is a HomePge</h1>")
})