const mongoose = require('mongoose');

const ConditionSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    keywords: [{ type: String }], // For matching symptoms
    redFlags: [{ type: String }],
    organSystem: { type: String },
    urgencyLevel: { type: Number, min: 0, max: 100 }, // 0-100 scale
    specialistType: { type: String },
    description: { type: String },
    guidelines: { type: String, default: "WHO/CDC Standard Triage" }
}, { timestamps: true });

ConditionSchema.index({ keywords: 1 });
ConditionSchema.index({ name: 'text' });

module.exports = mongoose.model('Condition', ConditionSchema);
