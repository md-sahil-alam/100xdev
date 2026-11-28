import { useState, createContext } from "react"
import "./App.css"
import { useContext } from "react"

// function App(){
//   return<>
//     <div>
//       <LightBulb/>
//     </div>
//   </>
// }

//context api

// step 1 define the context
const BulbContext = createContext()
function App(){
    const [bulbOn,setBulbOn] = useState(true)
  return<>
    <div>
      {/* step 2 */}
      {/* provide the context */}
      <BulbContext.Provider value={{
          bulbOn:bulbOn,
          setBulbOn:setBulbOn
      }} >
        <LightBulb/>
      </BulbContext.Provider>
    </div>
  </>
}





// function LightBulb(){
//   const [bulbOn,setBulbOn] = useState(true)
//   return<>
//     <div>
//       <BulbState bulbOn={bulbOn} />
//       <ToggeleBulbState setBulbOn={setBulbOn} />
//     </div>
//   </>
// }

function LightBulb(){
  return<>
    <div>
      <BulbState  />
      <ToggeleBulbState />
    </div>
  </>
}







// function BulbState({bulbOn}){
//   return <>
//     <div>
//       {bulbOn?"Bulb ON" :"Bulb Off"}
//     </div>
//   </>
// }

function BulbState(){
  const {bulbOn}=useContext(BulbContext);
  return <>
    <div>
      {bulbOn?"Bulb ON" :"Bulb Off"}
    </div>
  </>
}






// function ToggeleBulbState({setBulbOn}){
//   function toggele(){
//     setBulbOn(currentState => !currentState)
//   }
//   return<>
//     <div>
//       <button onClick={toggele} >Toggele</button>
//     </div>
//   </>
// }

function ToggeleBulbState(){
  const { bulbOn ,setBulbOn}= useContext(BulbContext)
  function toggele(){
    setBulbOn(!bulbOn)
  }
  return<>
    <div>
      <button onClick={toggele} >Toggele</button>
    </div>
  </>
}

export default App;