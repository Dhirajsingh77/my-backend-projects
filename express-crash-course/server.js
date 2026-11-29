const express=require("express");
const app = express();
const path =require("path");
const port=process.env.PORT || 8000;

app.use(express.static(path.join(__dirname,"public")));
app.get("/about",(req,res)=>{
    //res.sendFile(path.join(__dirname,"public","index.html "));
   // console.log("hii");
    res.send("hii")
})

app.listen(port,()=>console.log(`server is listening on port number ${port}`));