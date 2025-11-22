
// import { Axios } from 'axios';

import axiosinstance from './utils/axios';

const App = () => {

  // let data=async ()=>{

  //   let value= await fetch('f/products/')
  //   let value1=await value.json();
  //   console.log(value1)
  // }
  // console.log(data);


  // let data=new Promise((res,rej)=>{
  //   res(fetch('https://fakestoreapi.com/products/'));
  // })

  // data.then((value)=>{
  //   return (value.json())
  // })
  // .then((value1)=>{
  //   console.log(value1)
  // })
  // .catch((error)=>{
  //   console.log(error);
  // })


  // axios.get('https://fakestoreapi.com/products/')
  // .then((value)=>{
  //   console.log(value.data)
  // })
  // .catch((error)=>{
  //   console.log(error);
  // })






  let data = async () => {
    try {
      // console.log("hello");
      let value = await axiosinstance.get('/products/');
      console.log(value.data);
    } catch (error) {
      console.log(error);
    }
  }







  return (
    <div>
      <button onClick={data} >Get Data</button>
    </div>
  )
}

export default App