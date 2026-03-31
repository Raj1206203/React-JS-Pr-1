import React, { useEffect, useRef, useState } from 'react'

const App = () => {
  let input = useRef(null);
  const [count, setCount] = useState(1);
  let newCount = 0;

  const increment = ()=>{
    if(Number(input.current.value)){
      newCount = count + Number(input.current.value);
    }else{
      newCount = count + 1;
    }
    setCount(newCount);
    localStorage.setItem('count',JSON.stringify(newCount));
  }

  const decrement = ()=>{
    if(Number(input.current.value)){
      newCount = count > 1 ? count - Number(input.current.value) : 1;
    }else{
      newCount = count - 1;
    }
    setCount(newCount);
    localStorage.setItem('count',JSON.stringify(newCount));
  }

  useEffect(()=>{
    let oldCount = JSON.parse(localStorage.getItem('count')) || 1;
    setCount(oldCount);
  },[])

  return (
    <>
      <input type="number" style={{fontSize : 20 ,}} placeholder='Enter A Number' name="" ref={input} id="" />
      <br /> <br />
      <button type='button' style={{fontSize: 24}} onClick={decrement}>-</button>
      <span style={{ fontSize: 24, margin: "10px", border: "2px solid black", padding:"0px 5px"}}>{count}</span>
      <button type='button' style={{fontSize: 24}} onClick={increment}>+</button>
    </>
  )
}

export default App