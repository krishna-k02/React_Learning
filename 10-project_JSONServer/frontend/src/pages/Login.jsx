import { NavLink, useNavigate, } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { nanoid } from 'nanoid'
import axiosInstance from '../api/Axios'
import { toast } from 'react-toastify'
const Login = () => {

    let Navigate = useNavigate();

    let {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();




    let usernotfound = '';

    let submithandle = async (userdata) => {
        userdata.id = nanoid();
        console.log(userdata);

        let { data } = await axiosInstance.get('/users');

        // console.log(data[0]);
        let userexist = data.find((user) => user.email == userdata.email && user.password == userdata.password);
        if (userexist) {
            toast.success("Login Succesfull")

            localStorage.setItem('user', JSON.stringify(userexist));
            Navigate('/')
            location.reload();

        }
        else {
            usernotfound = `User Not found check email and password`
            console.log(usernotfound)
            toast.error("User Not found check email/password");
        }

        reset()
    }

    return (
        <div className='  h-screen flex justify-center mt-4'>
            <form action="" onSubmit={handleSubmit(submithandle)} className=' w-1/2 h-fit rounded-2xl bg-gray-700 mt-8 p-10 flex flex-col font-mono hover:scale-102 transition duration-90 shadow-2xl hover:shadow-gray-600'>
                <h1 className='text-3xl m-1 text-center'>Login Account</h1>
                <input {...register("email", { required: '-> enter-email' })} type="email" placeholder='email' className='text-2xl outline-0 border-b p-2 hover:border-blue-500' />
                {<small className='text-red-500'>{errors?.email?.message}</small>}
                <input {...register("password", { required: '-> enter-password' })} type="password" placeholder='********' className='text-2xl outline-0 border-b p-2 hover:border-blue-500' />
                {<span className=' text-red-500'>{errors?.password?.message}</span>}
                <button type="submit" className=' p-2 text-2xl bg-gray-600 mt-3 rounded-2xl hover:bg-gray-800 hover:cursor-pointer'>login</button>
                <p className='p-1 mt-2 text-lg'>I have no accout {`->`} <NavLink to={'/register'} className='text-blue-500 p-2 hover:cursor-pointer hover:bg-gray-800 hover:rounded'>Register</NavLink></p>
            </form>

        </div>
    )
}

export default Login