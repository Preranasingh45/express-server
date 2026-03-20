import express from "express";

const app = express();
const PORT = 5000;

app.use(express.json());
 let users = [
  {id:1, name: "prerana", email: "prerana@gmail.com"},
  {id:2, name: "anmol", email: "anmol@gmail.com"},
  {id:3, name: "priya", email: "priya@gmail.com"},
];

function validateUser(req, res, next) {
    const { name, email } = req.body;

    if(!name || !email) {
        return res.status(400).json({
            error: "Name and email requried"
        });
    } 

    if (typeof name !== "string" || name.trim() === ""){
        return res.status(400).json({
            error: "Name must be valid"
        });
    }
    if (!email.includes("@")){
        return res.status(400).json({
            error: "Invalid email format"
        })
    }
}

app.get("/api/users", (req, res) => { 
    res.json(users);  
});

app.get("/api/users/:id", (req, res) => {
    const userId = parseInt(req.params.id);
    const user =  users.find(u => u.id === userId);

    if(!user) {
        return res.status(404).json({message: "User not found"})
    }
    res.json(user);
});

app.post("/users", validateUser, (req, res) => {
    const {name, email} = req.body;
    const newUser = {
        id: users.length + 1,
        name : name.trim(),
        email
    };

    users.push(newUser);
    res.json({
        message : "New user added successfully.",
        user : newUser
    })
}
);

app.put("/users/:id", validateUser, (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === parseInt(req.params.id));

    if (!user) {
        return req.status(404).json({message: "user not found"})
    }
        user.name = req.body.name.trim();
        user.email = req.body.email

        res.json({
                message: "user updated sucessfully",
                user
            });
});

app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);
    if (index === -1){
        return res.status(404).json({message: "user not found "})
    };
    const deletedUser = users.splice(index, 1);
    users.splice(index, 1);
    res.json({msg: "User deleted",
    user: deletedUser[0]
    }) ;
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});  