import express from 'express';
import morgan from 'morgan';
//create new express app object
const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));   

app.use(morgan('combined'));

function mid1(req,res,next){
    console.log(mid1);
    next();
}

let mid2=(req,res,next)=>{
    console.log('mid2')
     return next();
}

app.get('/ping',[mid1,mid2],(req,res)=>{
    return res.json({messages:'Hello World'});
});  


app.post('/pong',(re,res)=>{
    return res.json({message:'mast'});   
});

app.post('/tweet/:id',(req,res)=>{  
    console.log(req.query);
    console.log(req.body);
    return res.json({message:'tweet posted'});
   });

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
}); 