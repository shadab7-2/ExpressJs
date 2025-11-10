const express = require('express');
const app = express();


app.get('/',(req, res)=>{
    console.log('user hits the resources')
    res.status(200).send('home page')
})

app.get('/about',(req, res)=>{
    res.status(200).send('About page')
})
app.get('/contact',(req, res)=>{
  res.status(200).send('contact page')
})

app.all("*", (req, res)=>{
    res.status(404).send('resources are not found')
})
app.listen(5000, ()=>{
    console.log('server is listening on the port : 5000...')
})
