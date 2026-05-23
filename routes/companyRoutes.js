const express = require('express');
const router = express.Router();
const { createJob, getCompanyJobs, updateJob, deleteJob, getApplications, updateApplicationStatus } = require('../controllers/companyController');
const auth = require('../middleware/auth');

router.use(auth(['company']));

router.post('/jobs', createJob);
router.get('/jobs', getCompanyJobs);
router.put('/jobs/:id', updateJob);
router.delete('/jobs/:id', deleteJob);
router.get('/applications', getApplications);
router.put('/applications/:id', updateApplicationStatus);

module.exports = router;
