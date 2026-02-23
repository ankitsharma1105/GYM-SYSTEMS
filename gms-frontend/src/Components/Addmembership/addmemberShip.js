import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify';
const AddmemberShip = ({ handleClose }) => {

    const [inputField, setInputField] = useState({ months: "", price: "" });
    const [membership, setMembership] = useState([]);


    const handleOnChange = (event, name) => {
        setInputField({ ...inputField, [name]: event.target.value })
    }

    const fetchMembership = async () => {
        try {
            const res = await axios.get('http://localhost:4000/plans/get-membership', { withCredentials: true });
            setMembership(res.data.memberships);
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        fetchMembership()
    }, [])

    const handleAddmembership = async () => {
        if (!inputField.months || !inputField.price) {
            return toast.error("Please enter both months and price");
        }
        try {
            const res = await axios.post('http://localhost:4000/plans/add-membership', inputField, { withCredentials: true });
            if (res.status === 201) {
                toast.success(res.data.message);
                fetchMembership();
                setInputField({ months: "", price: "" });
            }
        } catch (err) {
            toast.error(err.response?.data?.error || "Failed to add membership");
        }
    }

    return (
        <div className='text-black'>
            <div className='flex flex-wrap gap-5 items-center justify-center'>
                {membership.map((item, index) => (
                    <div key={index} className='p-3 border-2 rounded-xl border-slate-900 font-bold'>
                        {item.months} Months - ₹{item.price}
                    </div>
                ))}
            </div>

            <hr className='mt-10 mb-10' />
            <div className='flex gap-10 mb-10'>

                <input value={inputField.months} onChange={(event) => handleOnChange(event, "months")} className='border-2 rounded-lg text-lg w-1/3 h-1/2 p-2' type='number' placeholder="Add No. of Months" />

                <input value={inputField.price} onChange={(event) => handleOnChange(event, "price")} className='border-2 rounded-lg text-lg w-1/3 h-1/2 p-2' type='number' placeholder="Add Price" />

                <div onClick={() => { handleAddmembership() }} className='text-lg border-2 p-1 w-auto mt-0 rounded-xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'> Add +</div>

            </div>
            <ToastContainer />
        </div >
    )
}

export default AddmemberShip