const express=require ('express');
require('dotenv').config()
const app = express();
const port=3000
app.get('/',(req,res)=>{
  res.send('Hello World')
})
app.get('/twitter',(req,res)=>{
  res.send('raoshi')

})
app.get('/login', (req,res)=>{
  res.send('login')
})
app.listen(port,()=>{
  console.log(`server is running on port ${port}`)})