const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    responsibilities: { type: [String], required: true },
    skills: { type: [String], required: true },
    salary: { type: String },
    location: { type: String },
    workMode: { type: String }, // Onsite, Remote, Hybrid
    questions: { type: Array, default: [] },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Job', JobSchema);
