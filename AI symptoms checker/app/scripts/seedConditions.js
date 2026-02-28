const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Condition = require('../models/Condition');

dotenv.config();

const conditions = [
    {
        name: "Acute Myocardial Infarction",
        keywords: ["chest pain", "shortness of breath", "sweating", "left arm pain", "jaw pain"],
        redFlags: ["Crushing chest pressure", "Pain radiating to jaw/arm", "Sudden diaphoresis"],
        organSystem: "heart",
        urgencyLevel: 95,
        specialistType: "Cardiologist",
        description: "A blockage of blood flow to the heart muscle."
    },
    {
        name: "Pulmonary Embolism",
        keywords: ["shortness of breath", "sharp chest pain", "coughing blood", "rapid heart rate"],
        redFlags: ["Sudden breathlessness", "Hemoptysis", "Pleuritic chest pain"],
        organSystem: "lungs",
        urgencyLevel: 90,
        specialistType: "Pulmonologist",
        description: "A condition in which one or more arteries in the lungs become blocked by a blood clot."
    },
    {
        name: "Ischemic Stroke",
        keywords: ["numbness", "confusion", "trouble speaking", "vision loss", "headache", "facial droop"],
        redFlags: ["Sudden weakness on one side", "Slurred speech", "Facial asymmetry"],
        organSystem: "brain",
        urgencyLevel: 98,
        specialistType: "Neurologist",
        description: "An interruption of blood supply to part of the brain, causing damage to brain tissue."
    },
    {
        name: "Common Cold",
        keywords: ["runny nose", "sneezing", "sore throat", "mild cough"],
        redFlags: [],
        organSystem: "respiratory",
        urgencyLevel: 10,
        specialistType: "General Physician",
        description: "A viral infection of your nose and throat."
    },
    {
        name: "Migraine",
        keywords: ["throbbing headache", "nausea", "sensitivity to light", "aura"],
        redFlags: ["Worst headache of life", "Sudden onset thunderclap headache"],
        organSystem: "brain",
        urgencyLevel: 30,
        specialistType: "Neurologist",
        description: "A headache that can cause severe throbbing pain or a pulsing sensation."
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, { family: 4 });
        console.log("Connected to MongoDB for seeding...");

        await Condition.deleteMany({});
        await Condition.insertMany(conditions);

        console.log("Database Seeded Successfully! ✅");
        process.exit(0);
    } catch (err) {
        console.error("Error seeding database:", err);
        process.exit(1);
    }
};

seedDB();
