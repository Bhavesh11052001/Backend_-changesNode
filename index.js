const bcrypt = require("bcrypt");
const express = require("express");
const app= express();
const {UserModel,TodoModel}=require("./db");
const jwt= require("jsonwebtoken");
const jwt_secret="ram";
const mongoose = require("mongoose");
app.use(express.json());
mongoose.connect("mongodb+srv://admin:test1234@cluster0.xteanfg.mongodb.net/todo_Bhavesh")



app.post("/sigup",async function(req,res)
{
const name=req.body.name;
const email=req.body.email;
const password=req.body.password;
const hashedpass= await bcrypt.hash(password,5);

await UserModel.create(
    {
      name:name,
      email:email,
      password:hashedpass
    }
)

res.json(
    {
        message:"you are signed up"
    }
)
})

app.post("/sigin",async function(req,res)
{

const email=req.body.email;
const password=req.body.password;

const user= await UserModel.findOne(
    {
        email:email,
       
    }
)
if(!user)
{
    res.status(403).json(
        {
        message:"Wrong Credentials"
        }
    )
}
const passwordMatch= bcrypt.compare(password,user.password);


if(passwordMatch)
{
    const token=jwt.sign({
        id:user._id.toString()
    },jwt_secret);

    res.json(
        {
            token:token
        }
    )
}
else{
    res.status(403).json({
        message:"InCorrect Credentials"
    })
}
})

app.post("/todo",auth,function(req,res)
{
    const id=req.userid;
    const description=req.body.description;
const done=req.body.done;
    TodoModel.create(
        {
        decription:description,
        done:done,
        userid:id
        }
    )

    res.json(
        {
            message:`added todo for ${id} id`
        }
    )
})
app.get("/todos",auth, async function(req,res)
{
    const id=req.userid;
   var todos =  await TodoModel.find({
    userid:id
   })
   console.log(todos);
const ftodo=todos.map(item=>(item.done==false)?item.decription:"");
if(ftodo)
{
    res.json(
        {
            todo:ftodo
        }
    )
}
else
    res.json(
        {
            message:`added todo for ${id} id`
        }
    )
})
function auth(req,res,next)
{
const token=req.headers.token;

const id=jwt.verify(token,jwt_secret);
console.log(id);
if(id)
{
 req.userid=id.id;
 next();
}
else
{
res.status(400).json(
    {
        message:"Credeentials Incorrect"
    }
)
}
}
app.listen(3000);


