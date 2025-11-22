import axios from "axios";


let axiosinstance=axios.create({
    baseURL:'https://fakestoreapi.com'
});


// Request axios-----------> 

axiosinstance.interceptors.request.use(
function (config){
    console.log("Request :--->\n",config);
    return config;
},
function (error){
    return Promise.reject(error);
}
)   
// Response axios-----------> 

axiosinstance.interceptors.response.use(
    (data)=>{
        console.log("Responce <---",data)
        return data;
    },
    (error)=>{
        return Promise.reject(error);
    }
)

export default axiosinstance;