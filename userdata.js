 const mongoose= require('mongoose');
mongoose.connect("mongodb://127.0.0.1:27017/fruitDB");

 const  fruitschema= new mongoose.Schema({
    name:String,
    rating:Number,
    review:String
 });

  module.exports= mongoose.model("fruit",fruitschema);