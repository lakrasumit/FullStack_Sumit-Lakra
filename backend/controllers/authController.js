import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const register = async (req, res) => {

    const {name, email, password} = req.body;

    try {
        if (await User.findOne( {email} )) {
            return res.status(400).json({msg: "User already registered"});
        }

        const salt = await bcrypt.salt(10);
        const hashed = await bcrypt.hash(password, salt);

        const user = await User.create(
            {
                name, email, password: hashed
            }
        );

        res.json({msg: "User created successfully"});
    } catch (error) {
        res.json(500).json({msg: error.message});
    }
};

const login = async (req, res) => {

    try {
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

        const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
        );

        res.status(200).json({ token });
  } catch (error) {
        res.status(500).json({ error: error.message });
  }
};

export { register, login };