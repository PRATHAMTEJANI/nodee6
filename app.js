const cookieParser = require('cookie-parser');
const express = require('express');
const app = express();
const bcrypt = require('bcrypt');
const path = require('path');
const userModel = require('./models/user')
const jwt = require('jsonwebtoken');

app.set("view engine" , "ejs");
app.use(express.json())
app.use(express.urlencoded({ extended: true}));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());

app.get('/' , (req, res) => {
    res.render('index');
});

//-----------------------------------------------------------------------
//Account creation is DONE by this  -----> LOGIN route
app.post('/create' ,  (req, res) => {
    let {username, email , password, age} = req.body;

    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt,  async (err, hash) => {
            let createdUser = await userModel.create({
                username,
                email,
                password: hash,
                age
            })
            
            let token = jwt.sign({email} , "shhhhhhhhhhhh");
            res.cookie("token" , token)
            res.send(createdUser)
        })
    })
})
// LOG-OUT route
app.get('/logout' , function(req, res) {
    res.cookie('token' , "" )
    res.redirect('/');
})
app.listen(3000);
//-----------------------------------------------------------------------


//-----------------------------------------------------------------------
app.get('/login' , function(req, res) {
    res.render('login')
})
app.post('/login' , async function(req, res) {
    let user = await userModel.findOne({email: req.body.email})  // emails na bases par badhu  thay che ahiya somake for all becuase of security purpose
    if(!user) return res.send("something went wrong")  //Error-Handling occure
    // console.log(user.password)
    // console.log(req.body.password)
    bcrypt.compare(req.body.password , user.password , function(err, result) {
        console.log(result)
        if(result) {
            let token = jwt.sign({email: user.email} , 'shhhhhhhhh');
            res.cookie('token' , token);
             res.send('Yes you can login');
        }
             else res.send("bhag bosdina paisa kama");
    })
})
//-----------------------------------------------------------------------

// $2b$10$fM1u9L.DtCdWTNM3Wx22H.xr7LzLug.4K65nXeGMMBkP.GvDzEcYy