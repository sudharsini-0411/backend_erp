import express from 'express';
import GRN from '../models/GRN.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticateToken, async (req, res) => {
  try {
    const grns = await GRN.find().sort({ createdAt: -1 });
    res.json(grns);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

router.post('/', authenticateToken, async (req, res) => {
  try {
    const grn = new GRN(req.body);
    await grn.save();
    res.status(201).json(grn);
  } catch (error) {
    res.status(400).json({ message: 'Error creating GRN', error: error.message });
  }
});

router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const grn = await GRN.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!grn) {
      return res.status(404).json({ message: 'GRN not found' });
    }
    res.json(grn);
  } catch (error) {
    res.status(400).json({ message: 'Error updating GRN', error: error.message });
  }
});

router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const grn = await GRN.findByIdAndDelete(req.params.id);
    if (!grn) {
      return res.status(404).json({ message: 'GRN not found' });
    }
    res.json({ message: 'GRN deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
