const express = require('express');
const router = express.Router();
const {
    getAllJobs,
    getJobById,
    applyForJob,
    getMyApplications,
    submitTestResult,
    getTestQuestions
} = require('../controllers/candidateController');
const auth = require('../middleware/auth');

router.use(auth(['candidate']));

router.get('/jobs',                         getAllJobs);
router.get('/jobs/:id',                     getJobById);
router.post('/apply',                       applyForJob);
router.get('/my-applications',              getMyApplications);
router.put('/test-result/:id',              submitTestResult);
router.get('/applications/:id/questions',   getTestQuestions);

module.exports = router;
