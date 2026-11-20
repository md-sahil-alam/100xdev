const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");


const app = express();

app.use(express.json())
app.use(cors())

const JWT_SECRET = "secret1234";

const users = [];

app.post("/signup",(req,res)=>{
  const username = req.body.username;
  const password = req.body.password;

  users.push({
    username:username,
    password:password
  })

  res.json({
    message: "u r sign in"
  })

  console.log(users)

})

app.post("/signin",(req,res)=>{
  const username = req.body.username;
  const password = req.body.password;

  const user = users.find(u => u.username===username && u.password===password );

  if(!user){
    return res.json({
      message: "invalid credebtial"
    })
  }

  const token = jwt.sign({
    username: username
  },JWT_SECRET);

  res.header("jwt",token)

  res.json({
    token: token
  })

})

app.get("/me", (req, res) => {
  const token = req.headers.token;
  try {
    const decodeInfo = jwt.verify(token, JWT_SECRET);

    const username = decodeInfo.username;

    const user = users.find(u => u.username === username);

    if (!user) {
      return res.status(401).json({
        message: "User not found"  
      });
    }
    

    res.json({
      username: user.username
    });

  } catch (err) {
    return res.status(401).json({
      message: "Invalid token"
    });
  }
});
const PORT = 8000;
app.listen(PORT,()=>{
  console.log("server is listning on port"+ PORT);
})