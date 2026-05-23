const express = require('express');
const app = express()
require('dotenv').config();

//PORT
const PORT = process.env.PORT || 3000
// middleware
app.use(express.json());

//serving static files
app.use(express.static('/'));

//general middleware
app.use((req, res, next)=>{
    console.log(`This is getting request from ${req.url} using the ${req.method} method`)
    next()
})

//root route
app.get('/', (req, res)=>{
    res.send("Welcome to API Route");
})

//get username and email
app.post('/user', (req, res)=> {
    const {name, email} = req.body;
    if(!name || !email) res.status(400).send('Missing Fields')

    res.status(201).send(`Hello, ${name}`)
});

//get user id
app.get('/user/:id', (req, res)=>{
    const id = req.params.id
    if(!id) res.status(400).send('Input your id');

    res.status(200).send(`user ${id}`)
})


app.listen(PORT, ()=>{
    console.log(`Server has started on the PORT ${PORT}`)
});

