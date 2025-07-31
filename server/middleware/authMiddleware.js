const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  console.log("AUTH HEADER:", req.headers.authorization); // 👈 Add this line

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Unauthorized: No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, role }
    next();
  } catch (err) {
    res.status(403).json({ msg: "Token is not valid" });
  }
};

module.exports = verifyToken;
// This middleware checks for a valid JWT token in the Authorization header.
// If valid, it decodes the token and attaches the user info to the request object.