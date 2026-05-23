const Job = require('../models/Job');
const Application = require('../models/Application');

exports.createJob = async (req, res) => {
    try {
        const newJob = new Job({ ...req.body, companyId: req.user.companyId });
        await newJob.save();
        res.status(201).json(newJob);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getCompanyJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ companyId: req.user.companyId });
        res.json(jobs);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.updateJob = async (req, res) => {
    try {
        const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(job);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.getApplications = async (req, res) => {
    try {
        const jobs = await Job.find({ companyId: req.user.companyId });
        const jobIds = jobs.map(j => j._id);
        const applications = await Application.find({ jobId: { $in: jobIds } }).populate('jobId');
        res.json(applications);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.updateApplicationStatus = async (req, res) => {
    try {
        const { status, currentRound } = req.body;
        const application = await Application.findByIdAndUpdate(
            req.params.id, 
            { status, currentRound }, 
            { new: true }
        );
        res.json(application);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ error: 'Job not found' });
        
        await Job.findByIdAndDelete(req.params.id);
        res.json({ message: 'Job deleted successfully' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};
