const express = require("express");
const path = require("path");
const app = express()
app.use(express.static(path.join)(__dirname, 'public'));
app.get('/', (req,res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
app.get("/products", (req,res)=>{
    res.sendFile(path.join(__dirname, 'public','products.html'));
})
app.get("/contact", (req,res)=>{
    res.sendFile(path.join(__dirname,'public', 'contact.html'))
})

const port = process.env.PORT || 3000;
app.listen(port, () =>{
    console.log(`Server running on http://localhost:${PORT}`);
});