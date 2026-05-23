const express = require('express');
const router = express.Router();
const { createCompany, getCompanies, updateCompany, deleteCompany } = require('../controllers/adminController');
const auth = require('../middleware/auth');

router.use(auth(['admin']));

router.post('/companies', createCompany);
router.get('/companies', getCompanies);
router.put('/companies/:id', updateCompany);
router.delete('/companies/:id', deleteCompany);

router.get('/candidates', require('../controllers/adminController').getCandidates);

module.exports = router;
