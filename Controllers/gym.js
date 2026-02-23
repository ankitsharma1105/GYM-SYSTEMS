const Gym = require('../Modals/gym')
const bcrypt = require('bcryptjs');
const crypto = require("crypto");
const nodemailer = require("nodemailer")
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { userName, password, gymName, profilePic, email } = req.body;

        const isExist = await Gym.findOne({ userName });

        if (isExist) {
            return res.status(409).json({ error: "UserName already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newGym = new Gym({
            userName,
            password: hashedPassword,
            gymName,
            profilePic,
            email
        });

        await newGym.save();
        res.status(201).json({ message: "Gym registered successfully" });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        })
    }
}

const cookieOptions = {
    httpOnly: true,
    secure: false, // Set to true in production
    sameSite: 'Lax',
    maxAge: 24 * 60 * 60 * 1000 // 1 day
};

exports.login = async (req, res) => {
    try {
        const { userName, password } = req.body;

        const gym = await Gym.findOne({ $or: [{ userName: userName }, { email: userName }] });
        console.log("Login attempt for identification:", userName);
        console.log("Gym found:", !!gym);

        if (gym && await bcrypt.compare(password, gym.password)) {
            const token = jwt.sign({ gym_id: gym._id }, process.env.JWT_SecretKey, { expiresIn: '1d' });
            res.cookie('cookie_token', token, cookieOptions).json({
                message: "Logged in successfully",
                gym: {
                    _id: gym._id,
                    userName: gym.userName,
                    gymName: gym.gymName,
                    profilePic: gym.profilePic
                }
            });
        } else {
            res.status(400).json({ error: 'Invalid credentials' });
        }


    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Server Error"
        })
    }
}

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.SENDER_EMAIL,
        pass: process.env.EMAIL_PASSWORD
    }
});



exports.sendOtp = async (req, res) => {
    try {

        const { email } = req.body;
        const gym = await Gym.findOne({ email });
        if (gym) {

            const buffer = crypto.randomBytes(4); // Get random bytes
            const token = buffer.readUInt32BE(0) % 900000 + 100000; // Modulo to get a 6-digit number
            gym.resetPasswordToken = token;
            gym.resetPasswordExpires = Date.now() + 3600000; // 1 hour expiry date

            await gym.save();

            // .       
            // .
            // Please Watch the youtube video for full code 
            // .
            // .
            // .

        } else {
            return res.status(400).json({ error: 'Gym not found' });
        }

    } catch (err) {
        res.status(500).json({
            error: "Server Error"
        })
    }
}


exports.checkOtp = async (req, res) => {
    try {
        const { email, otp } = req.body;
        // .       
        // .
        // Please Watch the youtube video for full code 
        // .
        // .
        // .
        res.status(200).json({ message: "OTP is Successfully Verified" })

    } catch (err) {
        res.status(500).json({
            error: "Server Error"
        })
    }
}


exports.resetPassword = async (req, res) => {
    try {
        const { email, newPassword } = req.body;

        const gym = await Gym.findOne({ email });

        if (!gym) {
            return res.status(400).json({ error: 'Some Technical Issue , please try again later' });
        }

        // .       
        // .
        // Please Watch the youtube video for full code 
        // .
        // .
        // .

        res.status(200).json({ message: "Password Reset Successfully" })

    } catch (err) {
        res.status(500).json({
            error: "Server Error"
        })
    }
}


exports.logout = async (req, res) => {
    res.clearCookie('cookie_token', cookieOptions).json({ message: 'Logged out successfully' });
}