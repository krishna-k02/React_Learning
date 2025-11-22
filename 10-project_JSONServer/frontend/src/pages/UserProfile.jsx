import React from 'react'
import { useNavigate } from 'react-router-dom';

const UserProfile = () => {
    // localStorage.clear()
    let Navigate=useNavigate()
  return (
    <div>
        <button onClick={()=>{localStorage.clear(); Navigate('/');location.reload()}}>Logout</button>
    </div>
    // fetch data from local storeage and show in the page implement the logout function  when user log out then clear localstorage data
  )
}

export default UserProfile