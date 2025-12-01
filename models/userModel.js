const {Schema,model} = require("mongoose");

const userSchema = new Schema({
  username: {
    type: String,
    required: [true,'name is required'],
    maxlength: 50
  },
  email:{
    type:String,
    required: [true,'email is required'],
    unique:true
  },
  password:{
    type:String,
    required: [true,'password is required'],
  },
  createdAt:{
    type:Date,
    default:Date.now,
  },
},{timestamps:true});

const UserModel = model("User", userSchema)

module.exports = UserModel