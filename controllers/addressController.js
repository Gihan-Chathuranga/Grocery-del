import Address from "../models/Address.js";

// Add Address
export const addAddress = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        const newAddress = new Address({
            ...req.body.address,
            userId: req.user._id,  // attach authenticated user
        });

        await newAddress.save();

        res.status(201).json({ success: true, message: 'Address added successfully' });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Get Address
export const getAddress = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        const addresses = await Address.find({ userId: req.user._id });

        res.json({ success: true, addresses });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};
