import { use, useState } from "react";
import  "./App.css"


function App(){
  const [count , setCount] = useState(0)
  function increase(){
        setCount(count+1);
  }
  return(<>
    <button onClick={increase} >count + </button>
    <div>{count}</div>
  </>
  )
}
export default App;