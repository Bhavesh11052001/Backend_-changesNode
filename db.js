const mongoose =require("mongoose");
const schema = mongoose.Schema;
const ObjectId =mongoose.ObjectId

const user= new schema(
    {
        name:String,
        email:String,
        password:String
    }
)


const todos= new schema(
    {
        decription:String,
        done:Boolean,
        userid:ObjectId

    }
)

const UserModel=mongoose.model('Users',user);
const TodoModel=mongoose.model('Todos',todos);

module.exports=
    {
        UserModel:UserModel,
        TodoModel:TodoModel
    }



