const express=require("express");
const app = express();
const path =require("path");
const port=process.env.PORT || 8000;

const posts=[
    {"id":1,"name":"dhiraj"},
    {"id":2,"name":"niraj"},
    {"id":3,"name":"siraj"},
    {"id":4,"name":"ziraj"}
];
/*
// get all posts
app.get("/api/post",(req,res)=>{
    res.json(posts);
})*/
// limit query
app.get("/api/post",(req,res)=>{   //http://localhost:8000/api/post?limit=3
    const limit=parseInt(req.query.limit);
    if(!isNaN(limit)&&limit>0){
        res.json(posts.slice(0,limit));
    }
    else{
        res.json(posts);
    }
})


// get single post(params)
app.get("/api/post/:id",(req,res)=>{
    const id=parseInt(req.params.id);
    res.json(posts.filter(posts=>posts.id==id));
})

app.listen(port,()=>console.log(`server is listening on port number ${port}`));