import { use, useState } from "react";
import  "./App.css"


//custom hook
function useCounter(){
  const [count , setCount] = useState(0)
  function increase(){
        setCount(count+1);
  }
  return {
    count: count,
    increase: increase
  }
}


function App(){
  return(
  <div>
    <Counter/>
  </div>

  )

}

// component
function Counter (){
const {count , increase} = useCounter();
  return(<>
    <button onClick={increase} >count + </button>
    <div>{count}</div>
  </>
  )
}
export default App;