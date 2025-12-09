// const express = require(express);
// const app = express();
// const port = 3000;
// app.use(express.json());
// users = [{
//     'id': 1,
//     'name': 'John Doe'
// },{
//     'id': 2,
//     'name': 'Jane Smith',
// },
// {
//     'id': 3,
//     'name': 'Alice Johnson'
// }
// ]
// app.get('/users', (req, res) =>{
//     res.json(users);
// });
// app.get('/users/:id', (req, res) => {
//     const userId = parseInt(req.params.id);
//     const user = users.find(u => u.id === userId);
//     if (!user) {
//            res.status(404).json({ message: 'User not found' });
// }
// else{
//     res.status(500).json({ message: 'Internal Server Error' });
// }
// res.status(200).json({
//     name:user.name,
//     id : user.id
// })
// });
// app.put('/updateUser/:id', (req, res) => {
//     const userId = parseInt(req.params.id);
//     const { name } = req.body;
//     const user = users.find(u => u.id === userId);
//     if (!user) {
//         return res.status(404).json({ message: 'User not found' });
//     }
//     user.name = name;
//     res.status(200).json({
//         message: 'User updated successfully',
//         updatedUser: user
//     });
// });
// app.delete("/deleteUser/:id",(req,res)=>{
// const urla = parseInt (req.params.id);
// user = users.findIndex(u => u.id === urla);
// if(!user){
//     res.status(500).json({message : 'User not found'});
// }
// res.status(200).json({message : 'User deleted successfully'});
// })
// app.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
// });


const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
const port = 3000;

const secretKey = "mySecretKey123";   


app.get('/login', (req, res) => {
    const user = {
        id: 1,
        username: 'john_doe'
    };

    const token = jwt.sign(user, secretKey, {
        expiresIn: '5s'
    });

    res.status(201).json({ generatedToken: token });
});
app.get('/profile', (req, res) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1]; 

    jwt.verify(token, secretKey, (err, decoded) => {

        if (err) {
            if (err.name === "TokenExpiredError") {
                return res.status(401).json({ message: "Token expired" });
            }
            if (err.name === "JsonWebTokenError") {
                return res.status(401).json({ message: "Invalid token" });
            }
            return res.status(401).json({ message: "Authorization error" });
        }

        res.status(200).json({
            message: "Access granted to protected profile",
            user: decoded
        });
    });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
