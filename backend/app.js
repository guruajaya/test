const express=require('express');
const app=express();
const cors=require('cors');
const products=require('./mock/product.json');
app.use(express.json());
app.use(cors())

app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

app.get('/api/products', (req, res)=>{
    res.json(products)
})

module.exports=app;