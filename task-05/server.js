const express = require('express');
const app = express();
const PORT = 3005;
/* Middleware */
app.use(express.json());
app.use(express.static('public'));
/* Temporary Database */
let tasks = [
    {
        id:1,
        text:"Learn Node.js"
    }
];
app.get('/api/tasks', (req,res)=>{
    res.json(tasks);
});
app.post('/api/tasks', (req,res)=>{
    const text = req.body.text || req.body.task || 'Unnamed Task';
    const newTask = {
        id:Date.now(),
        text:text
    };
    tasks.push(newTask);
    res.json({
        message:"Task Added",
        task:newTask
    });
});
app.put('/api/tasks/:id', (req,res)=>{
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);
    if(task){
        const text = req.body.text || req.body.task;
        if(text){
            task.text = text;
        }
        res.json({
            message:"Task Updated",
            task
        });
    }else{
        res.status(404).json({
            message:"Task Not Found"
        });
    }
});
app.delete('/api/tasks/:id', (req,res)=>{
    const id = parseInt(req.params.id);
    tasks = tasks.filter(t => t.id !== id);
    res.json({
        message:"Task Deleted"
    });
});
/* Start Server */
app.listen(PORT, ()=>{
    console.log(`Server Running:
    http://localhost:${PORT}`);
});