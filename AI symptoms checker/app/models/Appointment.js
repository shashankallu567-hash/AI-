const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    clinicName: { type: String, required: true },
    specialization: { type: String, required: true },
    date: { type: Date, required: true },
    time: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    symptomSessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'SymptomSession' }
}, { timestamps: true });

AppointmentSchema.index({ userId: 1 });
AppointmentSchema.index({ date: 1 });
AppointmentSchema.index({ status: 1 });

module.exports = mongoose.model('Appointment', AppointmentSchema);
