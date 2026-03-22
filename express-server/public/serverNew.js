import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());


const users = [
    { id: 1, name: "Rahul", age: 30, email: "rahul@gmail.com" },
  { id: 2, name: "Anmol", age: 29, email: "anmol@gmail.com" },
  { id: 3, name: "Rahul", age: 17, email: "rahul2@gmail.com" },
];

app.get("/users/search", (req, res ) => {
    const nameQuery = req.query.name;

    if(!nameQuery) {
        return res.status(404).json({message: "please provide a name to search "})
    };

    const filterUsers = users.filter(user => user.name.toLowerCase() === nameQuery.toLowerCase());

    if (filterUsers.length === 0) {
        return res.status(404).json({message:  "no user found"})
    };
    res.json(filterUsers);
});


app.get("/users/adults", (req, res) =>{
    const nameQuery = req.query.name;
    
    if(!nameQuery) {
        return res.status(404).json({message: "please provide a name to search"})
    }
    const filterUsers = users.filter(user => user.age >=18);

    if(filterUsers.length === 0) {
        return res.status(404).json({message: "no user found"});
    };
    res.json(filterUsers);    
});


app.get("/users/emails", (req, res) =>{
    const nameQuery = req.query.name;
    
    if(!nameQuery) {
        return res.status(404).json({message: "please provide a name to search"})
    }
    const filterUsers = users.filter(user => user.name.toLowerCase()===nameQuery.toLowerCase()).map(user=>user.email);
    console.log(filterUsers);

    if(filterUsers.length === 0) {
        return res.status(404).json({message: "no user found"});
    };
    res.json(filterUsers);    
});

app.listen(3000, () => {
    console.log(`Server running at http://localhost:${PORT}`)
});