import e from "express";
import express from "express";

const PORT = 3000;
const app = express();

app.use(express.json());

let customers = [
    {id: 1, name: "Andris", email: "andris@gmail.com"},
    {id: 2, name: "Bence", email: "bence@gmail.com"},
    {id: 3, name: "Cecil", email: "cecil@gmail.com"},
    {id: 4, name: "Dani", email: "dani@gmail.com"},
];

app.get("/customers", (req, res) => {
  res.status(200).json(customers);
});

app.get("/customers/:id", (req, res) => {
    const id = +req.params.id
    const [customer] = customers.filter(customer => customer.id === id)
    if(!customer){
        return res.status(404).json({message: "Customer not found"})
    }
    res.status(200).json(customer)
})


app.post("/customers", (req, res) => {
    const {name, email} = req.body
    if(!name || !email){
        return res.status(400).json({message: "Invalid credentials"})
    }
    const id = customers.length? customers[customers.length - 1].id + 1 : 1
    const customer = {id, name, email}
    customers.push(customer)
    res.status(201).json(customer)
})


app.put("/customers/:id", (req, res) => {
    const id = +req.params.id
    const customer = customers.find((customer) => customer.id === id)
    if(!customer){
        return res.status(404).json({message: "Customer not found"})
    }

    const {name, email} = req.body
    if(!name || !email){
      return res.status(400).json({message: "Invalid credentials"})
    }
    const index = customers-indexOf(customer)
    customer[index] = {id, name, email}

    res.status(200).json(customer[index])

})


app.put("/customers/:id", (req, res) => {
    const id = +req.params.id
    customers = customers.filter((customer) => customer.id !== id)
    res.status(200).json({message: "Deleted successfully"})
});


app.listen(PORT, () => {
  console.log(`Server runs on https://localhost:${PORT}`);
});