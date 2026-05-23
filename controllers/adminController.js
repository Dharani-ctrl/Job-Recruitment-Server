const Company = require('../models/Company');
const User = require('../models/User');
const Application = require('../models/Application');
const Job = require('../models/Job');
const bcrypt = require('bcryptjs');

exports.createCompany = async (req, res) => {
    try {
        const { email } = req.body;
        
        // 1. Check if email already exists in User collection
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'Email is already registered as a user' });
        }

        // 2. Check if email already exists in Company collection
        const existingCompany = await Company.findOne({ email });
        if (existingCompany) {
            return res.status(400).json({ error: 'Company with this email already exists' });
        }

        const company = new Company(req.body);
        await company.save();

        if (!req.body.password) {
            await Company.findByIdAndDelete(company._id);
            return res.status(400).json({ error: 'Password is required for creating a company account' });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(req.body.password, salt);

        try {
            const newUser = new User({
                name: req.body.hrName,
                email: req.body.email,
                password: hashedPassword,
                role: 'company',
                companyId: company._id
            });
            await newUser.save();
            res.status(201).json(company);
        } catch (userErr) {
            // Rollback company creation if user creation fails
            await Company.findByIdAndDelete(company._id);
            if (userErr.code === 11000) {
                return res.status(400).json({ error: 'Duplicate email error during user creation' });
            }
            throw userErr;
        }
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ error: 'Duplicate email error during company creation' });
        }
        res.status(500).json({ error: err.message });
    }
};

exports.getCompanies = async (req, res) => {
    try {
        const companies = await Company.find();
        res.json(companies);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.updateCompany = async (req, res) => {
    try {
        const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(company);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.deleteCompany = async (req, res) => {
    try {
        await Company.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Company deleted' });
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.getCandidates = async (req, res) => {
    try {
        const candidates = await User.find({ role: 'candidate' }).select('-password').lean();
        
        const enhancedCandidates = await Promise.all(
            candidates.map(async (candidate) => {
                const apps = await Application.find({ candidateId: candidate._id })
                    .populate({
                        path: 'jobId',
                        populate: {
                            path: 'companyId',
                            select: 'companyName'
                        }
                    });
                
                const companyNames = apps
                    .map(app => app.jobId?.companyId?.companyName)
                    .filter(name => !!name);
                
                const uniqueCompanyNames = [...new Set(companyNames)];
                
                return {
                    ...candidate,
                    companiesApplied: uniqueCompanyNames
                };
            })
        );

        res.json(enhancedCandidates);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};
