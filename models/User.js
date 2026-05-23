const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'company', 'candidate'], default: 'candidate' },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' }, // Only for company users
    phone: { type: String },
    education: { type: String },
    experience: { type: String },
    skills: { type: [String], default: [] },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
