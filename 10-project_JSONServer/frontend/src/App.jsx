// import instance from "./api/axios"
import { useEffect } from "react";
import Navigation from "./component/Navigation";
import MainRoutes from "./Router/MainRoutes";
import useInfiniteProducts from "./utils/useInfiniteProducts";

const App = () => {

  // let getdata=async()=>{
  // let data=await instance.get("/posts");
  // console.log(data.data);
  // }

  let {getproducts}=useInfiniteProducts();

  useEffect(()=>{
    getproducts();
  }),[];

  return (
    <div className="bg-gray-800 text-white     p-2  ">
      <Navigation className='max-w-screen' />
      {/* <button onClick={getdata} >Get Data</button> */}
      <MainRoutes className='w-full' />
    </div>
  )
}

export default App