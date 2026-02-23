import axios from "axios";

const API_URL = 'http://localhost:4000/members';

const getMonthlyJoined = async () => {
    try {
        const res = await axios.get(`${API_URL}/all-member`, { withCredentials: true });
        const today = new Date();
        const members = res.data.members.filter(m => new Date(m.createdAt).getMonth() === today.getMonth());
        return { members };
    } catch (err) {
        console.log(err);
        return { members: [] };
    }
}

const threeDayExpire = async () => {
    try {
        const res = await axios.get(`${API_URL}/all-member`, { withCredentials: true });
        const today = new Date();
        const threeDaysLater = new Date();
        threeDaysLater.setDate(today.getDate() + 3);
        const members = res.data.members.filter(m => {
            const nextBill = new Date(m.nextBillDate);
            return nextBill > today && nextBill <= threeDaysLater;
        });
        return { members };
    } catch (err) {
        console.log(err);
        return { members: [] };
    }
}


const fourToSevenDaysExpire = async () => {
    try {
        const res = await axios.get(`${API_URL}/all-member`, { withCredentials: true });
        const today = new Date();
        const fourDaysLater = new Date();
        fourDaysLater.setDate(today.getDate() + 4);
        const sevenDaysLater = new Date();
        sevenDaysLater.setDate(today.getDate() + 7);
        const members = res.data.members.filter(m => {
            const nextBill = new Date(m.nextBillDate);
            return nextBill >= fourDaysLater && nextBill <= sevenDaysLater;
        });
        return { members };
    } catch (err) {
        console.log(err);
        return { members: [] };
    }
}

const expired = async () => {
    try {
        const res = await axios.get(`${API_URL}/all-member`, { withCredentials: true });
        const today = new Date();
        const members = res.data.members.filter(m => new Date(m.nextBillDate) <= today);
        return { members };
    } catch (err) {
        console.log(err);
        return { members: [] };
    }
}
const inActiveMembers = async () => {
    try {
        const res = await axios.get(`${API_URL}/all-member`, { withCredentials: true });
        const members = res.data.members.filter(m => m.status === 'InActive');
        return { members };
    } catch (err) {
        console.log(err);
        return { members: [] };
    }
}



export { getMonthlyJoined, threeDayExpire, fourToSevenDaysExpire, expired, inActiveMembers };