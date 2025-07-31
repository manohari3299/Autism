const express = require("express");
const { uploadSymbol, getRandomSymbols } = require("../controllers/symbolController");
const verifyToken = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const router = express.Router();

router.post("/upload", verifyToken, upload.single("image"), uploadSymbol);
router.get("/random", getRandomSymbols);

module.exports = router;
// This route handles symbol uploads and fetching random symbols.
// The `upload` middleware processes the image file, and `verifyToken` ensures the user is authenticated.
// The `uploadSymbol` controller saves the symbol with the uploaded image and label.    