import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Stopwatch from "./stopwatch.jsx";

function App() {

const colors = ["red", "blue", "green", "yellow", "pink", "purple", "orange"];
let c = 0;

function handleKeyDown(e){
  c+=1;
  if (c == colors.length) c=0;
    e.target.style.color = colors[c];
    console.log(c);
}
  
  return (
    <div>
      <Stopwatch />
      <input onKeyDown={handleKeyDown} />
    </div>
  )
}

export default App
