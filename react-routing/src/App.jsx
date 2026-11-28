import './app.css';
import{ BrowserRouter,Routes,Route, Link , useNavigate, Outlet, } from "react-router-dom" //HashRouter for extention


function App(){
  return <>
    <BrowserRouter>
      <Routes>

        <Route path='/' element={<Layout/>} >
          <Route path='/' element={<Landing/>}></Route>
          <Route path='/neet/online-coatching-class-11' element={<Class11Program/>}></Route>
          <Route path='/neet/online-coatching-class-12' element={<Class12Program/>}></Route>
          <Route path='*' element={<ErrorPage/>}></Route>
        </Route>

      </Routes>
    </BrowserRouter>
  </>
}

function Layout(){
  return <><div style={{height:"5vh", backgroundColor:"yellow", color:"white"}}>
    <Link to="/">home</Link>|
    <Link to="/neet/online-coatching-class-11">class 11th</Link>|
    <Link to="/neet/online-coatching-class-12">class 12th</Link>|
  </div>
  
  <div style={{height:"80vh",  textAlign:"center"}}>
    <Outlet/>
  </div>
  <div style={{height:"12vh", backgroundColor:"black" , color:"white"}}>footer</div>
  </>
}

function Landing(){
  return <div>welcome to allen</div>
}

function Class11Program(){
  return <div>class 11th</div>
}

function Class12Program(){
  const navigate = useNavigate();

  function redirectUser(){
    navigate("/")
  }

  return <div>
    call 12th

    <button onClick={redirectUser} >go back</button>

  </div>
}

function ErrorPage(){ 
  return <div>404 page not found:/</div>
}

export default App

