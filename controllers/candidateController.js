const Job = require('../models/Job');
const Application = require('../models/Application');
const { generateQuestionsForSkills } = require('../utils/questionGenerator');

exports.getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().populate('companyId', 'companyName logo');
        res.json(jobs);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).populate('companyId', 'companyName logo');
        if (!job) return res.status(404).json({ error: 'Job not found' });
        res.json(job);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.applyForJob = async (req, res) => {
    try {
        const { jobId, name, email, mobile, resume, education, experience } = req.body;

        // Prevent duplicate applications
        const existing = await Application.findOne({ jobId, candidateId: req.user.id });
        if (existing) return res.status(400).json({ error: 'Already applied for this job' });

        const application = new Application({
            jobId,
            candidateId: req.user.id,
            name,
            email,
            mobile:     mobile     || '',
            resume:     resume     || 'resume-uploaded',
            education:  Array.isArray(education)  ? education  : [],
            experience: Array.isArray(experience) ? experience : [],
        });
        await application.save();
        res.status(201).json(application);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({ candidateId: req.user.id }).populate('jobId');
        res.json(applications);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.submitTestResult = async (req, res) => {
    try {
        const { testScore } = req.body;
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { testScore, currentRound: 'Aptitude Round', status: 'Aptitude Round' },
            { new: true }
        );
        res.json(application);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.getTestQuestions = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id).populate('jobId');
        if (!application) {
            return res.status(404).json({ error: 'Application not found' });
        }
        if (application.jobId?.questions && application.jobId.questions.length > 0) {
            return res.json(application.jobId.questions);
        }
        const skills = application.jobId?.skills || [];
        const questions = generateQuestionsForSkills(skills);
        res.json(questions);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};
