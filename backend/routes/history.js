const express = require('express');
const router = express.Router();
const Analysis = require('../models/Analysis');

// Get all past analyses (most recent first)
router.get('/history', async (req, res) => {
  try {
    const history = await Analysis.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select('-resume -jobDescription'); // don't send full text back
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a specific analysis
router.delete('/history/:id', async (req, res) => {
  try {
    await Analysis.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
