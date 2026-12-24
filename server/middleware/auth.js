const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ success: false, message: "Please login again." });
  }
};

const sellerOnly = (req, res, next) => {
  if (req.user.role !== "seller") {
    return res.status(403).json({ success: false, message: "Sellers only." });
  }

  next();
};

const optionalAuth = (req, res, next) => {
  if (!req.headers.authorization) return next();

  protect(req, res, next);
};

module.exports = { protect, sellerOnly, optionalAuth };