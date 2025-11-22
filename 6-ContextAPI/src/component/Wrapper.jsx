import { createContext } from "react";
import {useState} from 'react'

export const todocontext=createContext(null)

const Wrapper = (props) => {
  const [tododata, settododata] = useState([
    { title: "work in admin", id: 1234, iscomplete: false },

  ])
  return (
    <todocontext.Provider value={[tododata, settododata]}>
      {props.children}
    </todocontext.Provider>
  );
}

export default Wrapper