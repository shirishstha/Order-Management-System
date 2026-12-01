//external module
const express= require('express');
const dotenv= require('dotenv');

//initialization of dotenv and app 
dotenv.config();
const app= express();


app.use(express.json());

app.get('/',(req, res)=>{
    res.json({
        success:true,
        message:"Server is running"
    })
})

PORT=process.env.PORT;
app.listen(PORT, ()=>{
    console.log(`Your app is running on http://localhost:${PORT}`);
})
