import { loaduser } from "./UserSlice";
import axios from 'axios'

let getuserdata = () => async (Dispatch, getState) => {
    try {
        console.log('current state>>>>>', getState())
        let res = await axios('http://localhost:3000/posts')
        Dispatch(loaduser(res.data))
        console.log(res.data)
    } catch (error) {
        console.log(error)
    }
}

export default getuserdata;