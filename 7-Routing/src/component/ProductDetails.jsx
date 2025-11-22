import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom';

const ProductDetails = () => {
    let Navigate=useNavigate();

    let Back=()=>{
        Navigate(-1)
    }

    let product=useParams();
  return (
    <div className='bg-gray-400 p-3'>
        <button onClick={Back} className='text-2xl border rounded p-1 font-thin  mb-2 px-3 text-gray-800 hover:cursor-pointer active:scale-97 hover:bg-gray-300 hover:text-blue-800 ' >Back</button>

        <h1 className=' bg-amber-500 p-1 font-sans'>{product.name}  Details </h1>
        <p className='font-thin text-2xl text-white bg-gray-600 mt-3 p-2 '>Lorem ipsum dolor sit, amet consectetur adipisicing elit. A nam quis blanditiis necessitatibus vero quidem iure in asperiores placeat modi corporis, unde minus dicta voluptate Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eius, optio. Quae itaque provident quas voluptatum nostrum corporis reprehenderit dolor repudiandae, eligendi est alias totam iusto odit, cupiditate vero quaerat. Velit! Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas dolor fugiat consequuntur enim qui esse aspernatur sunt sed non. Assumenda distinctio a aut velit culpa quas repudiandae placeat excepturi numquam neque autem facere fugit deserunt nemo, voluptas illum libero quam nesciunt dolorem blanditiis totam tenetur. Voluptatem culpa animi sed expedita. maxime perferendis nesciunt ab voluptas!</p>
        
    </div>

  )
}

export default ProductDetails