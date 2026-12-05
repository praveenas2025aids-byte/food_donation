
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res, next) => {
    try {
        const { name, email, phone, address, password } = req.body;

        const existinguser = await User.findOne({ email });

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "User Already Exist",
                data: email
            });
        }

        const hasedpassword = await bcrypt.hash(password, 10);

        const data = new User({
            name,
            email,
            phone,
            address,
            password: hasedpassword
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Customer Registered Successfully",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                phone: data.phone,
                address: data.address,
                role: data.role
            }
        });

    } catch (error) {
        next(error);
    }
};


const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "No Email Exists"
            });
        }

        const validpassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Password is Wrong"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES || "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "Login Successful",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
};

module.exports = { registerUser, loginUser };
