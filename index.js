 const express= require('express');
 const app= express();
 const path= require('path');
 const usermodel=require('./models/usermodel');
 app.use(express.json());
 app.use(express.urlencoded({extended:true}));
  app.set("view engine","ejs");
  app.use(express.static(path.join(__dirname,"public")));
  app.get("/",function(req,res){
    res.render('next');
  });
  app.get("/users", async function(req,res){
    let users= await usermodel.find();
    res.render('users',{users});
  });
  app.get("/update/:id", async function(req,res){
    let updatedusers= await usermodel.findOne({_id: req.params.id});
    res.render("update",{updatedusers});
  });
  app.get("/delete/:id", async function(req,res){
    let deletedusers= await usermodel.findOneAndDelete({_id: req.params.id});
    res.redirect('/users');
  });
  app.post("/update/:id", async function(req,res){
    let updatedusers= await usermodel.findOneAndUpdate({_id: req.params.id}, req.body, {new: true});
    res.redirect('/users');
  });
  app.post("/create", async function(req,res){
    const {name,email,image}=req.body;
     let newUser= await usermodel.create({
      name,email,image
    });
      res.redirect('/users');
  });
  app.listen(3000);