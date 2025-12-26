// Home route
exports.home = (req, res) => {
  res.json({
    success: true,
    message: "Welcome to the Express MVC Server"
  });
};

// About route
exports.about = (req, res) => {
  res.json({
    success: true,
    message: "This is a simple Express.js backend using MVC pattern"
  });
};

// Contact route
exports.contact = (req, res) => {
  res.json({
    success: true,
    message: "Contact us at: support@example.com"
  });
};

// Dynamic data route (current time)
exports.getTime = (req, res) => {
  res.json({
    success: true,
    time: new Date().toLocaleString()
  });
};

// POST route: echo JSON data back
exports.echoData = (req, res) => {
  const data = req.body;

  // Simple validation (Bonus)
  if (!data || Object.keys(data).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Request body cannot be empty"
    });
  }

  res.json({
    success: true,
    receivedData: data
  });
};
