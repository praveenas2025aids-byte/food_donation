
const User = require("../models/user");

const registerUser = async (req, res) => {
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

        const data = new User({
            name,
            email,
            phone,
            address,
            password
        });

        await data.save();

        res.status(200).json({
            success: true,
            message: "Customer Registered Successfully",
            data: data
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration Failed",
            error: error.message
        });
    }
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Email does not exist"
            });
        }

        if (password !== user.password) {
            return res.status(400).json({
                success: false,
                message: "Password is wrong"
            });
        }

        res.status(200).json({
            success: true,
            message: "Login Successful",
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
        res.status(500).json({
            success: false,
            message: "Login Failed",
            error: error.message
        });
    }
};

module.exports = { registerUser, loginUser };
