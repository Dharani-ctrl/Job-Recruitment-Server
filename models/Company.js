const mongoose = require('mongoose');

const CompanySchema = new mongoose.Schema({
    companyName: { type: String, required: true },
    founderName: { type: String, required: true },
    manager: { type: String },
    hrName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    logo: { type: String }, // URL to logo
    location: { type: String },
    description: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Company', CompanySchema);
