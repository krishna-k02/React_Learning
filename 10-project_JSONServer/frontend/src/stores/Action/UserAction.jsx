// import axiosInstance from "../../api/Axios"
import axiosInstance from './../../api/Axios'


let asyncRegisterUser= (userdata)=> async ()=>{
    try {
        let res= await axiosInstance.post("/users",userdata)
        console.log(res);


    } catch (error) {
        console.log(error)
    }
}

export default asyncRegisterUser;