const LaundryRequest = require('../models/LaundryRequest');
const LostFound = require('../models/LostFound');

exports.getLaundryRequests = async (req, res) => {
  try {
    const requests = await LaundryRequest.find();
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateLaundryStatus = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { status, currentStage } = req.body;
    const request = await LaundryRequest.findById(requestId);
    if (status) request.status = status;
    if (currentStage) request.currentStage = currentStage;
    if (status === 'ACCEPTED') request.dhobiId = req.user.id;
    await request.save();
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getLostItems = async (req, res) => {
  try {
    const items = await LostFound.find().populate('reportedBy', 'username');
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.respondToLostItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { status, response } = req.body;
    const item = await LostFound.findById(itemId);
    if (status) item.status = status;
    if (response) item.response = response;
    await item.save();
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
