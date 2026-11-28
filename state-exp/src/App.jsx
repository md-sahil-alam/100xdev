import { useState } from "react"
import "./App.css"

function App(){
  return<>
    <div>
      <LightBulb/>
    </div>
  </>
}


function LightBulb(){
  const [bulbOn,setBulbOn] = useState(true)
  return<>
    <div>
      <BulbState bulbOn={bulbOn} />
      <ToggeleBulbState setBulbOn={setBulbOn} />
    </div>
  </>
}

function BulbState({bulbOn}){
  
  return <>
    <div>
      {bulbOn?"Bulb ON" :"Bulb Off"}
    </div>
  </>
}

function ToggeleBulbState({setBulbOn}){
  function toggele(){
    setBulbOn(currentState => !currentState)
  }
  return<>
    <div>
      <button onClick={toggele} >Toggele</button>
    </div>
  </>
}

export default App;