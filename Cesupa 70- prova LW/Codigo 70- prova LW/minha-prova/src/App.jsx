import './App.css'
import {Outlet} from "react-router-dom";
import NavBar from "./components/NavBar";

function App() {
  return (
    <>
      <NavBar/>
      <h1>Area de navegação</h1>
      <Outlet/>
      <p>Estou sempre aqui, mas a NavBar ainda está acima de mim</p>
    </>
  )
}

export default App
