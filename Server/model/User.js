const mongoose= require("mongoose");
const {Schema , model} = mongoose


const userSchema = new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
})

const User=model("TestUser",userSchema);
module.exports = User;

// Uncomment the line below if you want to export the model directly
// module.exports = mongoose.model("User", userSchema);