// middleware/authorize.js

const authorize = (...allowedRoles) => {
  return (req, res, next) => {

    // user role comes from logged-in user
    const userRole = req.user.role;

    // check permission
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: "Access Denied"
      });
    }

    next();
  };
};

module.exports = authorize;