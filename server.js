const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(bodyParser.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/userDB')

.then(() => console.log("MongoDB Connected"))

.catch(err => console.log(err));


// SCHEMA

const userSchema = new mongoose.Schema({

    name:String,
    email:String,
    password:String

});

const User = mongoose.model('User', userSchema);



// REGISTER API
app.post('/register', async(req,res)=>{
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ success: true, message: 'User Registered' });
  } catch(err) {
    console.error('Register error:', err.message);
    res.status(400).json({ success: false, message: err.message });
  }
});



// LOGIN API
app.post('/login', async(req,res)=>{
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if(user){
      res.json({ success: true, user: user });
    } else {
      res.json({ success: false, message: 'Invalid Email or Password' });
    }
  } catch(err) {
    console.error('Login error:', err.message);
    res.status(400).json({ success: false, message: err.message });
  }
});



// READ USERS
app.get('/users', async(req,res)=>{
  try {
    const users = await User.find();
    res.json(users);
  } catch(err) {
    console.error('Get users error:', err.message);
    res.status(400).json({ success: false, message: err.message });
  }
});



// UPDATE USER
app.put('/updateUser/:id', async(req,res)=>{
  try {
    await User.findByIdAndUpdate(req.params.id, req.body);
    res.json({ success: true, message: 'User Updated' });
  } catch(err) {
    console.error('Update error:', err.message);
    res.status(400).json({ success: false, message: err.message });
  }
});



// DELETE USER
app.delete('/deleteUser/:id', async(req,res)=>{
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'User Deleted' });
  } catch(err) {
    console.error('Delete error:', err.message);
    res.status(400).json({ success: false, message: err.message });
  }
});



app.listen(3000, ()=>{

    console.log("Server Running on Port 3000");

});