const jwt = require('jsonwebtoken');

// Verify JWT Token
exports.protect = async (req, res, next) => {
  try {
    let token;

    // Get token from header
    const authHeader = req.headers.authorization;
    if (authHeader) {
      const parts = authHeader.split(' ');
      if (parts.length === 2 && parts[0].toLowerCase() === 'bearer') {
        token = parts[1];
      }
    }

    // Check if token exists
    if (!token) {
      return res.status(401).json({ error: 'Please login to access this resource' });
    }

    // Verify token
    const decodedData = jwt.verify(token, process.env.JWT_SECRET);

    req.user = {
      id: decodedData.id,
      userType: decodedData.userType,
    };

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token has expired. Please login again' });
    }
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Check if user is worker
exports.authorizeWorker = (req, res, next) => {
  if (req.user.userType !== 'worker' && req.user.userType !== 'both') {
    return res.status(403).json({ error: 'Only workers can access this resource' });
  }
  next();
};

// Check if user is job poster
exports.authorizeJobPoster = (req, res, next) => {
  if (req.user.userType !== 'jobPoster' && req.user.userType !== 'both') {
    return res.status(403).json({ error: 'Only job posters can access this resource' });
  }
  next();
};

// Check if user is admin
exports.authorizeAdmin = (req, res, next) => {
  if (req.user.userType !== 'admin') {
    return res.status(403).json({ error: 'Only admins can access this resource' });
  }
  next();
};
