import { useState, createContext } from "react"
import "./App.css"
import { useContext } from "react"
import { Children } from "react";

// v1
// function App(){
//   return<>
//     <div>
//       <LightBulb/>
//     </div>
//   </>
// }

//v2
//context api

// step 1 define the context
// const BulbContext = createContext()
// function App(){
//     const [bulbOn,setBulbOn] = useState(true)
//   return<>
//     <div>
//       {/* step 2 */}
//       {/* provide the context */}
//       <BulbContext.Provider value={{
//           bulbOn:bulbOn,
//           setBulbOn:setBulbOn
//       }} >
//         <LightBulb/>
//       </BulbContext.Provider>
//     </div>
//   </>
// }

//v3
//custom bulb provider
const BulbContext = createContext();
function BulbProvider({children}){
  const [bulbOn,setBulbOn] = useState(true);

    return <BulbContext.Provider value={{
          bulbOn:bulbOn,
          setBulbOn:setBulbOn
      }} >

        {children}

    </BulbContext.Provider>
}

function App(){ 
  return<>
    <div>
      <BulbProvider>
        <LightBulb/>
      </BulbProvider>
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
      <ToggleBulbState />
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
  //step 3
  //consume the context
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

function ToggleBulbState() {
  const { bulbOn,setBulbOn } = useContext(BulbContext);

  function toggle() {
    setBulbOn(!bulbOn)
  }

  return (
    <div>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}

export default App;