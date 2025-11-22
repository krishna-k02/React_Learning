import { useState } from "react";
import Create from "./component/Create";
import Read from "./component/Read"
import './style.css'

const App = () => {

  return (
    <div className="flex  rounded-2xl text-white" >
      <Create />
      <Read />

    </div>

  )
}

export default App