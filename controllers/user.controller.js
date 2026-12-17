const User = require('../models/user.model'); // model file import

// CREATE new user
exports.createUser = async(req, res) =>{
    try{
        const { name, email } = req.body || {};  // request ses data nikalna
        const user = await User.create({ name, email }); //save in database
        res.status(201).json(user);
    }catch(error){
        res.status(400).json({message: error.message});  // error
    }
};


// READ  :  get all users

exports.getUsers = async(req,res) => {
    try{
     const users  = await User.findAll(); //select * from users, query
     res.json(users);
    } catch (error) {
res.status(500).json({ message: error.message });
    }
}


// READ: one user, with id
exports.getUserById = async (req, res) => {
    try{
        const user = await User.findByPk(req.params.id);
        if(!user) return res.status(404).json({ message: 'User not found '});
        res.json(user);
    }catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//UPDATE  
exports.updateUser = async (req, res) => {
    try{ 
        const user = await User.findByPk(req.params.id); // first find user
        if(!user) return res.status(404).json({ message: 'User not found' });

        const { name, email } = req.body || {};
        await user.update({ name, email });
        res.json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//DELETE user
exports.deleteUser = async(req, res) =>{
    try{
        const user = await User.findByPk(req.params.id);
        if(!user) return res.status(404).json({ message: 'User not found '});

        await user.destroy();
        res.json({ message: 'User deleted '});
    }catch (error){
           res.status(500).json({ message: error.message });
    }
}