import React, { Fragment, useState } from 'react'

import Create from './component/Create'
import Read from './component/Read'
import Greet from './component/Greet'


const App = () => {

  const [userdata, setuserdata] = useState([
    {name:"mohan",age:19},
    {name:"shyam",age:28},
    {name:"sarthak",age:22},
    {name:"harsh",age:29},
  ])

  const [username, setusername] = useState("")
  const [userage, setuserage] = useState(Number)
  let value="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto, quod!";
 
  return (
    <>
      <Create username={username} setusername={setusername} userage={userage} setuserage={setuserage} />

      <Read userdata={userdata} setuserdata={setuserdata}/>
      <Greet value={value}/>
      
    </>
  )
}

export default App;