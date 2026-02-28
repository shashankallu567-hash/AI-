const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    passwordHash: { type: String, required: true },
    age: { type: Number },
    gender: { type: String },
    medicalHistory: [{ type: String }],
    riskHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'SymptomSession' }]
}, { timestamps: true });

UserSchema.index({ email: 1 });
UserSchema.index({ name: 'text' });

module.exports = mongoose.model('User', UserSchema);
