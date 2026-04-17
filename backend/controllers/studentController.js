const Stone = require('../models/Stone');
const Machine = require('../models/Machine');
const LaundryRequest = require('../models/LaundryRequest');
const LostFound = require('../models/LostFound');
const Notification = require('../models/Notification');

exports.getStones = async (req, res) => {
  try {
    const stones = await Stone.find();
    res.json(stones);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.bookStone = async (req, res) => {
  try {
    const { stoneId } = req.params;
    const stone = await Stone.findById(stoneId);
    if (!stone.available) return res.status(400).json({ message: 'Stone not available' });
    stone.available = false;
    stone.bookedBy = req.user.id;
    stone.bookedAt = new Date();
    stone.bookedUntil = new Date(Date.now() + 2 * 60 * 60 * 1000);
    await stone.save();
    res.json(stone);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMachines = async (req, res) => {
  try {
    const machines = await Machine.find();
    res.json(machines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.bookMachine = async (req, res) => {
  try {
    const { machineId } = req.params;
    const machine = await Machine.findById(machineId);
    if (!machine.available) return res.status(400).json({ message: 'Machine not available' });
    machine.available = false;
    machine.bookedBy = req.user.id;
    machine.bookedAt = new Date();
    machine.bookedUntil = new Date(Date.now() + 2 * 60 * 60 * 1000);
    await machine.save();
    res.json(machine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createLaundryRequest = async (req, res) => {
  try {
    const { description } = req.body;
    const user = await require('../models/User').findById(req.user.id);
    const request = new LaundryRequest({
      studentId: req.user.id,
      studentName: user.username,
      description
    });
    await request.save();
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getLaundryRequests = async (req, res) => {
  try {
    const requests = await LaundryRequest.find({ studentId: req.user.id });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.reportLostItem = async (req, res) => {
  try {
    const { itemDescription, type } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const lostItem = new LostFound({
      reportedBy: req.user.id,
      itemDescription,
      imageUrl,
      type
    });
    await lostItem.save();
    res.status(201).json(lostItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
