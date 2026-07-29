import express from "express";

const router = express.Router();

// @route   POST /api/contact
// @desc    Handle contact form submission
// @access  Public
router.post("/", (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: "Please provide name, email, and message.",
      });
    }

    console.log(`Received contact message from ${name} (${email}): ${message}`);

    return res.status(200).json({
      success: true,
      message: "Thank you for reaching out! Your message has been received.",
    });
  } catch (error) {
    console.error("Error processing contact message:", error);
    return res.status(500).json({
      success: false,
      error: "Server error handling contact request.",
    });
  }
});

export default router;
