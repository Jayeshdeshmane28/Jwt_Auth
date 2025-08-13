const jwt= require("jsonwebtoken");
const jwtSecret = process.env.JWT_SECRET; 

module.exports = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }

    jwt.verify(token, jwtSecret, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: "Invalid token" });
        }
        req.user = decoded; // Attach user info to request
        next(); // Proceed to the next middleware or route handler
    });
}