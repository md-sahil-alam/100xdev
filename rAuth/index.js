const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();

//help to parse json body from request
app.use(express.json());

//for cors origin frontend and backend when on diff domain
app.use(cors())

const users=[];

const JWT_SECRET = "my_secret_key";

app.post("/signup",(req,res)=>{
  const userName = req.body.userName;
  const password = req.body.password;

  users.push({
    userName:userName,
    password:password
  })

  res.json({
    message:"u are signed in"
  })
  console.log(users)
  
})


app.post("/signin",(req,res)=>{
  const userName = req.body.userName;
  const password = req.body.password;


  const user = users.find(u => 
    u.userName === userName && u.password === password
  );

   if (!user) {
    return res.status(403).json({
      message: "Invalid username or password"
    });
  }

  //gen token 
  const token = jwt.sign({
    userName: userName
  },JWT_SECRET)
 
  res.json({
    message: token
  });

  console.log(users)
})


app.get("/me", (req, res) => {
  const token = req.headers.token;
  try {
    const decodeInfo = jwt.verify(token, JWT_SECRET);

    const userName = decodeInfo.userName;

    const user = users.find(u => u.userName === userName);

    if (!user) {
      return res.status(401).json({
        message: "User not found"
      });
    }

    res.json({
      userName: user.userName
    });

  } catch (err) {
    return res.status(401).json({
      message: "Invalid token"
    });
  }
});

const PORT = 8000;
app.listen(PORT,()=>{
  console.log("app is listing on Port "+PORT);
})