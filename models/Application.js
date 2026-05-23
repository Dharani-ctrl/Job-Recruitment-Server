const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
    degree:      { type: String, default: '' },
    institution: { type: String, default: '' },
    year:        { type: String, default: '' },
    grade:       { type: String, default: '' }
}, { _id: false });

const ExperienceSchema = new mongoose.Schema({
    company: { type: String, default: '' },
    role:    { type: String, default: '' },
    years:   { type: String, default: '' },
    current: { type: Boolean, default: false }
}, { _id: false });

const ApplicationSchema = new mongoose.Schema({
    jobId:          { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    candidateId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name:           { type: String, required: true },
    email:          { type: String, required: true },
    mobile:         { type: String, default: '' },
    resume:         { type: String, required: true }, // filename or URL
    education:      { type: [EducationSchema], default: [] },
    experience:     { type: [ExperienceSchema], default: [] },
    status: {
        type: String,
        enum: ['Applied', 'Shortlisted', 'Aptitude Test Round', 'Aptitude Round', 'Technical Round', 'HR Round', 'Selected', 'Rejected'],
        default: 'Applied'
    },
    currentRound: { type: String, default: 'Applied' },
    testScore:    { type: Number, default: 0 },
    appliedAt:    { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Application', ApplicationSchema);
