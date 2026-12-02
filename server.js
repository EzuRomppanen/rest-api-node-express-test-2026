const express = require('express')
const app = express()
app.use(express.json())
let products = [
    {id:1,name:"Puhelin", quantity: 10,price: 599},
    {id:2,name:"Tietokone", qantity: 5,price: 1299},
    {id:3,name:"Hiiri", quantity: 20,price: 29},
    {id:4,name:"Näppäimistö", quantity: 15,price: 49},
    {id:5,name:"Kaiutin", quantity: 8,price: 99}
]
// CREATE
app.post('/products',(req, res) => {
    const nextId = Math.max(0, ...products.map(p => p.id)) +1; 
    const product = {id: nextId, ...req.body}
    products.push(product)
    res.status(201).json(product)
})
// READ
app.get('/',(req, res) => res.json({"message":"Hello"}))
app.get('/products', (req, res)=> res.json(products)) 
app.get ('/products/:id', (req, res) => {
        const product = products.find(p => p.id === Number(req.params.id));
        if(!product) return res.status(404).json({error:"Not Found"})
        res.json(product)    
})
// UPDATE
app.patch('/products/:id', (req, res) => {
        const index = products.findIndex(p => p.id === Number(req.params.id));
        if(index===-1) return res.status(404).json({error:"Not found"});
        res.status(200).json(products[index])

})
// DELETE
app.delete('/products/:id', (req, res) => {
        const index = products.findIndex(p => p.id === Number(req.params.id));
        if(index===-1) return res.status(404).json({error:"Not found"});
        products.splice(index, 1);
        res.status(204).end();
})
app.listen(3000, () => console.log ('Running in http://localhost:3000'))
