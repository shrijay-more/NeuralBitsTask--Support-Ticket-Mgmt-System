
import jwt from 'jsonwebtoken';

// Verify whether the user has a valid JWT
const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Check whether token exists
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Access denied. Please login first.'
            });
        }

        // console.log('authheader', authHeader);
        // Extract token
        const token = authHeader.split(' ')[1];

       //  console.log('token', token);
        
        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Attach logged-in user's information
        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token'
        });
    }
};

export default protect;
