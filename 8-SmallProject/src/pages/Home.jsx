import React, { useEffect, useState } from 'react'

const Home = () => {
  const [data, setdata] = useState("")

  useEffect(()=>{
    console.log("Home mounded")

    return ()=>{
      console.log("Home UnMounted");
    }
  },)
  return (
    <div>Home
      <input onChange={(ev)=>setdata(ev.target.value)} type="text" value={data} />
    </div>
    
  )
}

export default Home