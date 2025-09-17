// Update User CartData
import User from "../models/User.js";

export const updateCart = async (req, res) => {
    try {
        // Use authenticated user from authUser middleware
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { cartItems: req.body.cartItems },
            { new: true } // return updated document
        );

        res.json({ success: true, message: "Cart Updated", user });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
};
