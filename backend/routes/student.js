const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const auth = require('../middleware/auth');
const multer = require('multer');

const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + '_' + file.originalname)
});
const upload = multer({ storage });

router.get('/stones', auth, studentController.getStones);
router.post('/stones/:stoneId/book', auth, studentController.bookStone);
router.get('/machines', auth, studentController.getMachines);
router.post('/machines/:machineId/book', auth, studentController.bookMachine);
router.post('/laundry-requests', auth, studentController.createLaundryRequest);
router.get('/laundry-requests', auth, studentController.getLaundryRequests);
router.post('/lost-items', auth, upload.single('image'), studentController.reportLostItem);
router.get('/notifications', auth, studentController.getNotifications);

module.exports = router;
