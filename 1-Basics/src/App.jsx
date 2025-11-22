import React, { useState } from 'react'
import { jsx } from 'react/jsx-runtime';

export const App = () => {

  //***create use state************** 

  let [user,setuser]=useState("Hello");

  let [person,setperson]=useState(
      [ {name:"krishna",age:19},
        {name:"sarthak",age:23},
        {name:"harsh",age:23},
        {name:"mohan",age:23},
        {name:"rahul",age:23},
      ]
    );
  // console.log(person);
  // console.log(user);

  let person2=person.map((value,index)=>{
    return <li key={index}>Name: {value.name} Age: {value.age}</li>
  })

  let [username,setusername]=useState("");
  let [userage,setuserage]=useState(0);

  // two way binding in jsx********************
 function handler(ev){
    setusername(ev.target.value);
    // console.log(username)
 }

 function submithandler(event){
  event.preventDefault();
  let data={
    username,
    userage
  }
  console.log(data)

 }

  return (
    <>
      Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit odit quis est molestiae animi delectus incidunt. Sequi ea dolorum necessitatibus repellat aliquam voluptas dolores, reiciendis ab doloribus soluta omnis aperiam?

      <ol>{person2} </ol>
      <form action="" onSubmit={submithandler}>
        <input
          type="text"
          placeholder='Enter name'
          onChange={handler}
          value={username}
        />;
        {/* <div>{username}</div> */}
        <br />
        <input 
          type="number" 
          onChange={(event)=>{setuserage(event.target.value)}}
          value={userage}
        />
        <br />
        <br />
        <button type='submit'>Submit</button>
      </form>

    </>
  )
  // export const a;
}

export default App;