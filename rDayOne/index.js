const express = require('express');
const corse = require('cors');
const app = express();
app.use(express.json());
app.use(corse());

let requestCount = 0;

function requestInc(){
  requestCount++;
  console.log(`Total Request count: ${requestCount}`);
}

app.get("/sum", requestInc ,(req, res) => {
  requestCount++;
  console.log(`Request count: ${requestCount}`);
  const a = parseInt(res.query.a);
  const b = parseInt(res.query.b);
  
  res.json({
    sum: a+b,
  })

})

const PORT = 8000;

app.listen(PORT,()=>{
  console.log(`server is running on port ${PORT}`)
})