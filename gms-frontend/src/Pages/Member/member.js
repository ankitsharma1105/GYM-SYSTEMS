import React, { useState, useEffect } from 'react'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import AddIcon from '@mui/icons-material/Add';
import { Link } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SearchIcon from '@mui/icons-material/Search';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Modal from '../../Components/Modal/modal';
import MemberCard from '../../Components/MemberCard/memberCard';
import AddmemberShip from '../../Components/Addmembership/addmemberShip';
import Addmembers from '../../Components/Addmembers/addmembers';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
const Member = () => {
    const [addMembership, setAddmemberShip] = useState(false);
    const [addMember, setAddmember] = useState(false)
    const [data, setData] = useState([]);
    const [skip, setSkip] = useState(0);
    const [search, setSearch] = useState("");
    const [isSearchModeOn, setIsSearchModeOn] = useState(false)

    const [currentPage, setCurrentPage] = useState(1);

    const [startFrom, setSTartFrom] = useState(0);
    const [endTo, setEndTo] = useState(9);
    const [totalData, setTotalData] = useState(0);
    const [limit, setLimit] = useState(9);

    const [noOfPage, setNoOfPage] = useState(0);

    useEffect(() => {
        fetchData(0, 9);
    }, [])

    const fetchData = async (skip, limits) => {
        try {
            const response = await axios.get(`http://localhost:4000/members/all-member?skip=${skip}&limit=${limits}`, { withCredentials: true });
            setData(response.data.members);
            setTotalData(response.data.totalMember);
            setNoOfPage(Math.ceil(response.data.totalMember / limits));
        } catch (err) {
            toast.error("Failed to fetch members");
            console.log(err);
        }
    }

    const handleMemberShip = () => {
        setAddmemberShip(prev => !prev);
    }

    const handleMembers = () => {
        setAddmember(prev => !prev);
    }

    const handlePrev = () => {
        if (currentPage > 1) {
            const newPage = currentPage - 1;
            const newSkip = (newPage - 1) * limit;
            setCurrentPage(newPage);
            setSkip(newSkip);
            setSTartFrom(newSkip);
            setEndTo(newSkip + limit);
            fetchData(newSkip, limit);
        }
    }

    const handleNext = () => {
        if (currentPage < noOfPage) {
            const newPage = currentPage + 1;
            const newSkip = (newPage - 1) * limit;
            setCurrentPage(newPage);
            setSkip(newSkip);
            setSTartFrom(newSkip);
            setEndTo(Math.min(newSkip + limit, totalData));
            fetchData(newSkip, limit);
        }
    }

    const handleSearchData = async () => {
        if (!search) return fetchData(0, limit);
        try {
            const response = await axios.get(`http://localhost:4000/members/search-member?searchTerm=${search}`, { withCredentials: true });
            setData(response.data.members);
            setIsSearchModeOn(true);
            setTotalData(response.data.members.length);
        } catch (err) {
            toast.error("Search failed");
        }
    }
    return (
        <div className='text-black p-5 w-3/4 h-[100vh]'>

            {/* block for banner */}
            <div className='border-2 bg-slate-900 flex justify-between w-full text-white rounded-lg p-3'>

                <div className='border-2 pl-3 pr-3 pt-1 pb-1 rounded-2xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black' onClick={() => handleMembers()}>Add Member <FitnessCenterIcon /> </div>
                <div className='border-2 pl-3 pr-3 pt-1 pb-1 rounded-2xl cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black' onClick={() => handleMemberShip()}>Membership <AddIcon /> </div>

            </div>

            {/* block for back to dashboard button */}
            <Link to={'/dashboard'}><ArrowBackIcon /> Back to Dashboard </Link>

            <div className='mt-5 w-1/2 flex gap-2'>
                <input type='text' value={search} onChange={(e) => { setSearch(e.target.value) }} className='border-2 w-full p-2 rounded-lg' placeholder='Search By Name or Mobile No' />
                <div onClick={() => { handleSearchData() }} className='bg-slate-900 p-3 border-2 text-white rounded-lg cursor-pointer hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:text-black'><SearchIcon /></div>
            </div>

            <div className='mt-5 text-xl flex justify-between text-slate-900'>
                <div>Total Members {isSearchModeOn ? totalData : null}</div>
                {
                    !isSearchModeOn ? <div className='flex gap-5'>
                        <div>{startFrom + 1} - {endTo} of {totalData} Members</div>
                        <div className={`w-8 h-8 cursor-pointer border-2 flex items-center justify-center hover:text-white hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 ${currentPage === 1 ? 'bg-gray-200 text-gray-400' : null}`} onClick={() => { handlePrev() }}><ChevronLeftIcon /></div>
                        <div className={`w-8 h-8 cursor-pointer border-2 flex items-center justify-center hover:text-white hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 ${currentPage === noOfPage ? 'bg-gray-200 text-gray-400' : null}`} onClick={() => { handleNext() }}><ChevronRightIcon /></div>
                    </div> : null
                }
            </div>

            <div className='mt-5 grid gap-5 grid-cols-3'>
                {
                    data.map((item, index) => {
                        return (
                            <MemberCard key={index} item={item} />
                        )
                    })
                }
            </div>

            {addMembership && <Modal header="Add Membership" handleClose={handleMemberShip} content={<AddmemberShip handleClose={handleMemberShip} />} />}
            {addMember && <Modal header={"Add New Member"} handleClose={handleMembers} content={<Addmembers />} />}
            <ToastContainer />
        </div>
    )
}

export default Member