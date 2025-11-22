import React from 'react'

const Read = (props) => {

    let userdata=props.userdata;
    let renderdata=userdata.map((value,index)=>{
    return <li key={index}>Name:{value.name} || Age:{value.age}</li>
  })

  return (
    <div>
        <hr />

      <h1>User Data </h1>
      <ol>
          {renderdata}
      </ol>
    </div>
  )
}

export default Read