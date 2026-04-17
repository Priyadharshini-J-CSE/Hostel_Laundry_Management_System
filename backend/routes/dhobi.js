const express = require('express');
const router = express.Router();
const dhobiController = require('../controllers/dhobiController');
const auth = require('../middleware/auth');

router.get('/laundry-requests', auth, dhobiController.getLaundryRequests);
router.put('/laundry-requests/:requestId', auth, dhobiController.updateLaundryStatus);
router.get('/lost-items', auth, dhobiController.getLostItems);
router.put('/lost-items/:itemId', auth, dhobiController.respondToLostItem);

module.exports = router;
