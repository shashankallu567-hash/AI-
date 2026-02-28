const mongoose = require('mongoose');

const SymptomSessionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    primarySymptom: { type: String, required: true },
    coSymptoms: [{ type: String }],
    severity: { type: Number, min: 1, max: 10 },
    duration: { type: String },
    redFlags: [{ type: String }],
    riskScore: { type: Number, min: 0, max: 100 },
    doctorType: { type: String },
    sessionTimestamp: { type: Date, default: Date.now },
    organImpact: { type: Object } // Added for organ impact visualizer
}, { timestamps: true });

SymptomSessionSchema.index({ userId: 1 });
SymptomSessionSchema.index({ riskScore: -1 });
SymptomSessionSchema.index({ createdAt: -1 });

module.exports = mongoose.model('SymptomSession', SymptomSessionSchema);
