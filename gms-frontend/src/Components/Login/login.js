import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
const Login = () => {
    const [loginField, setLoginField] = useState({ "userName": "", "password": "" });
    const navigate = useNavigate();

    const handleLogin = async () => {
        if (!loginField.userName || !loginField.password) {
            return toast.error("Please enter both username and password");
        }
        try {
            const res = await axios.post('http://localhost:4000/auth/login', loginField, {
                withCredentials: true
            });
            if (res.status === 200) {
                localStorage.setItem("isLogin", 'true');
                localStorage.setItem("gymDetails", JSON.stringify(res.data.gym));
                localStorage.setItem("gymName", res.data.gym.gymName || '');
                toast.success(res.data.message);
                setTimeout(() => {
                    navigate('/dashboard');
                    window.location.reload(); // To trigger App.js useEffect properly if needed
                }, 1000);
            }
        } catch (err) {
            toast.error(err.response?.data?.error || "Login Failed");
        }
    }

    const handleOnChange = (event, name) => {
        setLoginField({ ...loginField, [name]: event.target.value });
    }
    return (
        <div className='w-1/3  p-10 mt-20 ml-20 bg-gray-50 bg-opacity-50 h-fit'>
            <div className='font-sans text-white text-center text-3xl '>Login</div>

            <input value={loginField.userName} onChange={(event) => { handleOnChange(event, "userName") }} type='text' className='w-full my-10 p-2 rounded-lg' placeholder='Enter userName' />

            <input value={loginField.password} onChange={(event) => { handleOnChange(event, "password") }} type='password' className='w-full mb-10 p-2 rounded-lg' placeholder='Enter password' />

            <div className='p-2 w-[80%] border-2 bg-slate-800 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-black font-semibold cursor-pointer' onClick={() => { handleLogin() }}>Login</div>
            <ToastContainer />
        </div>
    )
}

export default Login