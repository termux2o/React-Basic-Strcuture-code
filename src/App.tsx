import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const App= ()=>{
  return (
    <div className='Aakash1'>
      hii Aaakash
    </div>
  )
} 






const App2= ()=>{

    const [text,setText]=useState("Default");
    const consoleName=()=>{

      console.log(text);

      }

      import { useEffect, useState } from "react";

const App = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then((res) => res.json())
      .then((result) => {
        console.log(result);
        setData(result);
      });
  }, []);

  return <div>{data?.title}</div>;
};
const sendData = () => {
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: "Hello",
      body: "Aaaksh",
      userId: 1,
    }),
  })
    .then((res) => res.json())  // when result Ready the  Convert To json
    .then((data) => console.log(data)); // when result ready console the result
};
  return (
    <>
    <div className='Aaaksh2'>
      hii Aaakash2
    </div>
    <input type='text' value={text} onChange={(e)=>setText(e.target.value)}/>
    <button  onClick={consoleName}> click me</button>
    </>
  )
} 


export default App;

export {App2};