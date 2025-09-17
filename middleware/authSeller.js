import jwt from 'jsonwebtoken';

const authSeller = (req, res, next) => {
    const sellerToken = req.cookies?.sellerToken;

    if (!sellerToken) {
        return res.status(401).json({ success: false, message: 'No token, not authorized' });
    }

    try {
        const decoded = jwt.verify(sellerToken, process.env.JWT_SECRET);

        // If you want to check only one specific seller:
        if (process.env.SELLER_EMAIL && decoded.email !== process.env.SELLER_EMAIL) {
            return res.status(401).json({ success: false, message: 'Not authorized seller' });
        }

        // attach decoded token to request
        req.seller = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

export default authSeller;
