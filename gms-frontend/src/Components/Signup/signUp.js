import React, { useState } from 'react'
import './signUp.css';
import Modal from '../Modal/modal';
import ForgotPassword from '../ForgotPassword/forgotPassword';
import axios from 'axios';
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';
import { ToastContainer, toast } from 'react-toastify';
const SignUp = () => {

    const [forgotPassword, setForgotPassword] = useState(false);
    const [inputField, setInputField] = useState({ gymName: "", email: "", userName: "", password: "", profilePic: "https://th.bing.com/th/id/OIP.h4NU8Jb9tA2gJLi3veRj-wHaEl?rs=1&pid=ImgDetMain" })
    const [loaderImage, setLoaderImage] = useState(false);
    const handleClose = () => {
        setForgotPassword(prev => !prev);
    }

    const handleOnchange = (event, name) => {
        setInputField({ ...inputField, [name]: event.target.value })
    }

    const uploadImage = async (event) => {

        // .       
        // .
        // Please Watch the youtube video for full code 
        // .
        // .
        // .


    }

    const handleRegister = async () => {
        if (!inputField.userName || !inputField.password || !inputField.email || !inputField.gymName) {
            return toast.error("Please fill all required fields");
        }
        setLoaderImage(true);
        try {
            const res = await axios.post('http://localhost:4000/auth/register', inputField);
            if (res.status === 201) {
                toast.success(res.data.message);
                setInputField({ gymName: "", email: "", userName: "", password: "", profilePic: "https://th.bing.com/th/id/OIP.h4NU8Jb9tA2gJLi3veRj-wHaEl?rs=1&pid=ImgDetMain" });
            }
        } catch (err) {
            toast.error(err.response?.data?.error || "Registration Failed");
        } finally {
            setLoaderImage(false);
        }
    }


    return (
        <div className='customSignup w-1/3 p-10 mt-20 ml-20 bg-gray-50 bg-opacity-50 h-[450px] overflow-y-auto'>
            <div className='font-sans text-white text-center text-3xl '>Register Your Gym</div>
            <input type='text' value={inputField.gymName} onChange={(event) => { handleOnchange(event, "gymName") }} className='w-full mb-10 p-2 rounded-lg' placeholder='Enter Gym Name' />
            <input type='email' value={inputField.email} onChange={(event) => { handleOnchange(event, "email") }} className='w-full mb-10 p-2 rounded-lg' placeholder='Enter Email' />
            <input type='text' value={inputField.userName} onChange={(event) => { handleOnchange(event, "userName") }} className='w-full mb-10 p-2 rounded-lg' placeholder='Enter UserName' />
            <input type='password' value={inputField.password} onChange={(event) => { handleOnchange(event, "password") }} className='w-full mb-10 p-2 rounded-lg' placeholder='Enter password' />

            <input type='file' onChange={(event) => uploadImage(event)} className='w-full mb-10 p-2 rounded-lg' />
            {loaderImage && <LinearProgress />}

            <img src={inputField.profilePic} className='mb-10 h-[200px] w-[250px]' />


            <div className='p-2 w-[80%] border-2 bg-slate-800 mx-auto rounded-lg text-white text-center text-lg hover:bg-white hover:text-black font-semibold cursor-pointer' onClick={() => handleRegister()}>Register</div>
            <ToastContainer />
        </div>
    )
}

export default SignUp