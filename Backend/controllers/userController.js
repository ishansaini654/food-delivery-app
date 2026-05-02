import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt" // Password ko secure (hash) karne ke liye library
import validator from "validator"


//login
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    console.log(email);
    try {
        const user = await userModel.findOne({ email });
        console.log("user : " , user);
        if (!user) {
            return res.json({ success: false, message: "User does not exist, please register first" })
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid password" })
        }
        const token = createToken(user._id);
        console.log("token : " , token)
        res.json({ success: true, token })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}


const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET)
}

//register user
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    console.log(name);

    // checking is user already exists.
    try {
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "User already exists" })
        }

        // validating email format and strong password.
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" })
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" })
        }

        //hasing user password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({
            name: name,
            email: email,
            password: hashedPassword
        })

        const user = await newUser.save() ;
         console.log("new user : " , user)
        const token = createToken(user._id)
        res.json({ success:true, token })
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error" })
    }
}
export { loginUser,registerUser}
