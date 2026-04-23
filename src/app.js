// const express = require ('express')

// const app = express()

// app.use("/home",(req,res)=>{
//     res.send("Home sweet Home")
// })

// app.use("/test",(req,res) =>{
//     res.send("hello from the server")
// })

// app.listen(3000, () => {
//     console.log("server is listening on port 3000")
// })


























const express = require ('express')

const app = express()

app.use("/test",(req,res)=>{
    res.send("hello hello its test")
})

app.use("/home",(req,res)=>{
    res.send("hello hello its home")
})

app.listen(3000,()=>{
    console.log("server is running successfully")
})