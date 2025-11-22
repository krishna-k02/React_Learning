import React from 'react'

let currentuser;

const Home = () => {
  currentuser =JSON.parse(localStorage.getItem('user')) ;

  return (
    <div>Home</div>
  )
}

export default Home
export {currentuser};