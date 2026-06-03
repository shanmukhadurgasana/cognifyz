const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const cors = require('cors');
const auth =require('./middleware/auth');
const User =require('./models/User');
const Task =require('./models/Task');
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public'));
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log('MongoDB Connected');
})
.catch(err=>{
    console.log(err);
});
app.post('/register',
async(req,res)=>{
    try{
        const {
            username,
            email,
            password
        } = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.json({
                message:
                'User Already Exists'
            });
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const user = new User({
            username,
            email,
            password:hashedPassword
        });
        await user.save();
        res.json({
            message:'Registration Successful'
        });
    }catch(error){
        res.status(500).json({
            message:'Server Error'
        });
    }
});
app.post('/login',
async(req,res)=>{
    try{
        const {
            email,
            password
        } = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.json({
                message:'User Not Found'
            });
        }
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );
        if(!isMatch){
            return res.json({
                message:'Wrong Password'
            });
        }
        const token = jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:'1d'}
        );
        res.json({
            message:'Login Successful',
            token
        });
    }catch(error){
        res.status(500).json({
            message:'Server Error'
        });
    }
});
app.get('/tasks',
auth,
async(req,res)=>{
    const tasks = await Task.find({
        userId:req.user.id
    });
    res.json(tasks);
});
app.post('/tasks',
auth,
async(req,res)=>{
    const task = new Task({
        text:req.body.text,
        userId:req.user.id
    });
    await task.save();
    res.json(task);
});
app.delete('/tasks/:id',
auth,
async(req,res)=>{
    await Task.findByIdAndDelete(
        req.params.id
    );
    res.json({
        message:'Task Deleted'
    });
});
app.listen(3006, ()=>{
    console.log(
    'Server Running on http://localhost:3006'
    );
});