import { useState } from "react";
import Create from "./component/Create";
import Read from "./component/Read"
import './style.css'

const App = () => {

  const [tododata, settododata] = useState([
    { title: "work in admin", id: 1234, iscomplete: false },

  ])


  return (
    <div className="flex  rounded-2xl text-white" >
      <Create tododata={tododata} settododata={settododata} />
      <Read tododata={tododata} settododata={settododata} />

    </div>

  )
}

export default App