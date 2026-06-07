const jwt = require("jsonwebtoken");

const User = require("../models/user.model");


// VERIFY TOKEN
exports.protect = async (req, res, next) => {
  try {
    let token;

    // get token from header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // no token
    if (!token) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    // verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // find user
    const user = await User.findById(decoded.userId)
      .select("-password");

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    // attach user
    req.user = user;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }
};



// ROLE AUTHORIZATION
exports.authorize = (...roles) => {
  return (req, res, next) => {

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    next();
  };
};