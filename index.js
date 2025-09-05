//setting up a basic express server
import express from 'express';
import bodyParser from 'body-parser';// allows us to take incoming post body
import {v4 as uuidv4} from 'uuid';

// The application initialization starts here
const app = express();
const PORT = 8000;

//To use JSON data from POSTMAN
app.use(express.json());

// initialize body perser to use json data in application
app.use(bodyParser.json());

app.use((err, req, res, next) =>{
    res.status(500).send("Error from server")
    next()
});

// an empty array of items
const items = [
    { id: 1, name: "Laptop", description: "This is a Mini Laptop" },
    { id: 2, name: "Samsung", description: "This is a Samsung Product" },
    { id: 3, name: "Iphone 12", description: "This is an Iphone series" }
];

app.get('/', (req, res) => {
    res.send("Hello, World!");

});

app.get('/items', (req, res) => {
    res.send({items});
});

app.get('/items/:id', (req, res) => {
    const {id} = req.params;

    const foundItem = items.find((item) => item.id == id);
    res.send(foundItem);
});

app.post('/items', (req, res) => {
    const item = req.body;
    
    //Using the spread operator to add values with unique id
    items.push({...item, id: uuidv4()});

    if(!items){
        return res.status(400).json({error: "Item not found"})
    }
    
    res.send(`Item with the name ${item.name} added to the database!`);
});

app.put('/items/:id', (req, res) => {
    const {id} = req.params;
    const{name, description} = req.body;

    const item = items.find((item) => item.id == id);

    res.send(`Item with the ${id} has been updated in the database.`);

    if(name){
        item.name = name;
    }
    if(description){
        item.description = description;
    }
});

app.delete('/items/:id', (req, res) => {
    const{id} = req.params;

    // Using the filter function to remove user from the array if false
    items = items.filter((item) => item.id !== id);
    res.send(`Item with id ${id} has been deleted from the database.`);
});

//This 404 error function 
app.get('/*splat', (req, res) => {
    res.send("<p> This page is not found, 404 Error</p>");
});


//allows application listen to incoming request
app.listen(PORT, () => console.log(`Server running on port: http://localhost:${PORT}`));