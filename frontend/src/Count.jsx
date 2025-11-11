import React, { useEffect, useRef, useState } from 'react'

const Count = () => {
  const [count ,setCount]= useState(0)
  const [run , setRun] = useState(true)
  const timeRef = useRef(null)
  useEffect(()=>{
    if(run){
     timeRef.current = setInterval(()=>{
      setCount(prev => prev + 1)
    } , 1000)
  }
    return () => clearInterval(timeRef.current)
  },[run]);

    function start(){
      setRun(true)
    } 
    function pause(){
      setRun(false)
    }

  return (
    <div>
      <button onClick={start}> start </button>
      <span>{count}</span>
      <button onClick={pause}> pause </button>
    
    </div>
  )
}

export default Count
