import axiosInstance from '../api/Axios'
import { loadpruducts } from '../stores/Reducers/PruductSlice'
import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';



const useInfiniteProducts = () => {
  let Dispatch = useDispatch();


    const [products, setproducts] = useState(useSelector(state=>state.productSl.data))
    const [hasmore, sethasmore] = useState(true)

    let getproducts = async () => {
        try {
            let { data } = await axiosInstance.get(`/products?_limit=6&_start=${products.length}`)
            Dispatch(loadpruducts([...products, ...data]));

            if (data.length == 0) {
                sethasmore(false)
            }
            else {
                sethasmore(true)
            }

            setproducts([...products, ...data]);
        }
        catch (error) {

        }
    }

    return {products,hasmore,getproducts}
    
}

export default useInfiniteProducts