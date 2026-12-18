// const express = require('express');   // Express ko import kiya
// const app = express();                // apni application banayi
// app.use(express.json()) // read JSON input -> req.body, 
// const PORT = 3000;

// // jab koi "/" par GET request bheje
// app.get('/', (req, res) => {
//   res.send('Hello! Mera pehla server chal raha hai');
// });

// //create
// app.post('/users',(req,res) => {
//     const { name, email } = req.body;  // body se name and email nikalna
// res.json({message: 'User mil gyaaa', name, email });
// });

// //read
// app.get('/users',(req, res)=> {
// res.send('Sare users dikhenge');
// });

// //update
// app.put('/users/:id', (req, res) =>{
//     const { name, email } = req.body;
//     res.json({ message: 'Update data mila' , id: req.params.id, name, email });
// });

// //Delete
// app.delete('/users/:id',(req, res) =>{
// res.send(`User ${req.params.id} delete  hoga`);
// });
// // server ko start kiya
// app.listen(PORT, () => {
//   console.log(`Server chal raha hai: http://localhost:${PORT}`);
// });







const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let users  = []; // temporary database
let nextId = 1;  // diff id of each new users


//CREATE 
app.post('/users',(req, res) =>{
    const { name, email } = req.body;
    const user = { id: nextId++ , name, email };
    users.push(user);
    res.status(201).json(user);
});

//READ  : get all users
app.get('/users', (req, res) =>{
   res.json(users);
});

//READ : read one user
app.get('/users/:id', (req, res) =>{
    const user = users.find(u => u.id === Number(req.params.id));
    if(!user) return res.status(404).json({message: 'User nhi mila'});
    res.json(user);
});

//UPDATE 
app.put('/users/:id', (req, res) =>{
    const user = users.find(u => u.id === Number(req.params.id));
    if(!user) return res.status(404).json({message: 'User nhi milaaa'});

    const { name, email } = req.body;
    user.name = name ?? user.name; // new nhi aya toh old wala hi rakhe
    user.email = email ?? user.email;
    res.json(user);
});


// DELETE 
 app.delete('/users/:id', (req, res) =>{
    const index = users.findIndex(u => u.id === Number(req.params.id));
    if(index === -1) return res.status(404).json({message: 'User nhi milaaaaa'});

    users.splice(index, 1);
    res.json({message : 'User deleted'})
 });


app.listen(PORT, () =>{
    console.log(`Server chal raha h : http://localhost:${PORT}`);
})