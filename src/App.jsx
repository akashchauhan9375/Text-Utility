import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Navbar from './Component/Navbar';
import TextForm from './Component/TextForm';
import About from './Component/About';
import Alert from './Component/Alert';
// import './App.css'
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";


let name = "Akash";
function App() {
  const [mode,setMode] = useState('light');
  const [alert,setAlert] = useState(null);

  const showAlert = (message,type)=>{
    setAlert({
      msg: message,
      type : type
    })

    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }

  const toggleMode = ()=>{
    if(mode === "light"){
      setMode('dark');
      document.body.style.background = '#042743';
      showAlert("Dark mode has been enabled","success")
    }
    else{
      setMode('light');
      document.body.style.background = 'white';
      showAlert("Light mode has been enabled","success")

    }
  }

  return (
    <>
    <BrowserRouter>
<Navbar title = {"TextUtils"} mode = {mode} toggleMode={toggleMode} />
<Alert alert={alert}/>
<div className="container">
    <Routes>
          <Route path="/about" element={<About mode={mode} />} />
          <Route path="/" element={<TextForm showAlert={showAlert} heading="Enter the text to analyze" mode={mode}/>}/>
          
    </Routes>

  
</div>
</BrowserRouter>
</>
  )
}

export default App
