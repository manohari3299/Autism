const Symbol = require("../models/Symbol");

const uploadSymbol = async (req, res) => {
  try {
    const { label } = req.body;
    const image = req.file;

    if (!image) return res.status(400).json({ msg: "Image required" });

    const newSymbol = new Symbol({
      label,
      imageUrl: image.path,
      createdBy: req.user.id
    });

    await newSymbol.save();

    res.status(201).json({ msg: "Symbol uploaded", symbol: newSymbol });
  } catch (err) {
    res.status(500).json({ msg: "Upload failed", error: err.message });
  }
};

const getRandomSymbols = async (req, res) => {
  try {
    const count = parseInt(req.query.count) || 4;
    const symbols = await Symbol.aggregate([{ $sample: { size: count } }]);
    res.json(symbols);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching symbols" });
  }
};

module.exports = { uploadSymbol, getRandomSymbols };
// This controller handles symbol uploads and fetching random symbols.
// The `uploadSymbol` function saves a new symbol with an image and label.