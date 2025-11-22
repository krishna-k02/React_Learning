import React, { use, useState } from 'react'

// import "./style.css"
import './styleTailwind.css'

const App = () => {
  // const [username, setusername] = useState('')
  
  let [username,setusername]=useState('');
  let [userage,setuserage]=useState(0);
  let [usersms,setusersms]=useState('');

  function addusername(ev){
    setusername(ev.target.value)
  }
  function adduserage(ev){
    setuserage(ev.target.value)
  }
  function addusersms(ev){
    setusersms(ev.target.value)
  }

  let data=new Array();

  const [userdata, setuserdata] = useState([])

  function addData(event){

    event.preventDefault();

    let user={
      name:username,
      age:userage,
      sms:usersms
    }
    // console.log(user)

    let newp=[...userdata];
    newp.push(<li key={data.size}>Name:{user.name}</li>);
    setuserdata(newp);

    // setuserdata([...userdata,newp])

    data.push(user);
    console.log(data);
    
  }
  
  
  // let a={
  //   color:"red",
  //   fontWeight:"400"
  // }


  return (
    <>
   
      <h1 className='read_list'>User Details Input </h1>
      <hr />
      <form onSubmit={addData} className='bg-gray-600 font-bold text-[25px]'>
        <label htmlFor="name">Full Name</label>
        <input type="text" name="" id="name" onChange={addusername} value={username}/>

        <br />
        <label htmlFor="age">Age</label>
        <input type="number" name="" id="age" value={userage}
        onChange={adduserage}
         />

        <br />
        <label htmlFor="message">Message</label>
        <textarea name="" id="message"
          onChange={addusersms}
        >
        </textarea>

        <br /><br />
        <button type="submit">Submit</button>
      </form>

      {/* data show  */}

      <h1>User List</h1>
      <ol>
      {userdata}
      </ol>
      

    </>
  )
}



export default App