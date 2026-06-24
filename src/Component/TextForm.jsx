import React, { useState } from 'react'

export default function TextForm(props) {
    const handleUpClick = () =>{
        // console.log(text);
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to uppercase","success");
    }

    const handleLoClick = () =>{
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to Lowercase","success");
    }

    const handleClear = () =>{
        let newText = " ";
        setText(newText);
        props.showAlert("Text cleared","success");
    }

    const handleCopy = ()=>{
      
      navigator.clipboard.writeText(text);
      props.showAlert("Text Copied Successfully",'success')
    }

    const handleOnChange = (event) =>{
        
        setText(event.target.value);
    }
    const[text,setText] = useState("Enter text here");

    
  return (
    <>
    <div className="container" style={{color :props.mode === 'light'?'#042743':'white'}}>
      
    <h1>{props.heading}</h1>
  
  <div className="mb-3">
    <textarea className="form-control" style={{background :props.mode === 'light'?'white':'#13466e',color :props.mode === 'light'?'#042743':'white'}} value = {text} onChange={handleOnChange} id="boxx" rows ="8"></textarea>
    <button className="btn btn-primary mt-2" onClick={handleUpClick} >Convet to UpperCase</button>
    <button className="btn btn-primary mt-2 ms-2" onClick={handleLoClick} >Convet to LowerCase</button>
    <button className="btn btn-primary mt-2 ms-2" onClick={handleClear} >Clear Test</button>
    <button className="btn btn-primary mt-2 ms-2" onClick={handleCopy} >Copy Test</button>


  </div> 
  </div>

  <div className="container" style={{color :props.mode === 'light'?'#042743':'white'}}>
    <h2>Text Summary</h2>
    <p>{text.trim() === ""? 0 : text.trim().split(/\s+/).length} words and {text.length} characters</p>
    <p>{0.008 * (text.trim()==="" ? 0 : text.trim().split(/\s+/).length)} Minutes required to read.</p>
     <h3>Preview</h3>
  <p>{text.length>0 ? text : "Enter something to preview here"}</p>
  </div>
 

</>
    
  )
}
