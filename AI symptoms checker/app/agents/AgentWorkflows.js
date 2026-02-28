const { OpenAI } = require('openai');
const Condition = require('../models/Condition');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'dummy_key'
});

class SymptomAnalysisAgent {
    async analyze(symptoms, age, gender) {
        // Step 0: Check accurate medical database for matches
        const userSymptoms = symptoms.toLowerCase().split(/[ ,.;]+/);
        const matches = await Condition.find({
            keywords: { $in: userSymptoms }
        }).limit(3).lean();

        const dbContext = matches.length > 0
            ? `Known matches from medical database: ${JSON.stringify(matches.map(m => ({ name: m.name, redFlags: m.redFlags, organ: m.organSystem })))}`
            : "No direct matches in local condition database.";

        const prompt = `You are a WHO/CDC-aligned medical triage AI.
    Cross-reference the following symptoms with our verified medical database.
    
    Database Context: ${dbContext}
    
    Analyze the following symptoms for a ${age}-year-old ${gender}:
    Symptoms: ${symptoms}
    
    1. Ask up to 3 clarifying questions if needed.
    2. Identify any absolute Red Flags (e.g., chest pain, sudden numbness).
    3. Determine the primary organ systems affected.
    
    Format output as JSON: { "questions": [], "redFlags": [], "organImpact": {"heart": int, "lungs": int, "brain": int} }`;

        try {
            const completion = await openai.chat.completions.create({
                model: "gpt-4",
                messages: [{ role: "system", content: prompt }],
            });
            return JSON.parse(completion.choices[0].message.content);
        } catch (e) {
            console.error("OpenAI Error, falling back to mock", e);
            return {
                questions: ["When did the symptoms start?", "Any fever?"],
                redFlags: symptoms.toLowerCase().includes("chest pain") ? ["High risk of acute myocardial infarction"] : [],
                organImpact: { heart: 50, lungs: 20, brain: 10 }
            };
        }
    }
}

class RiskScoringAgent {
    scoreRisk(analysisResult, severity, durationDays, comorbidities) {
        let score = 0;

        // 40% Red flag severity
        score += analysisResult.redFlags.length > 0 ? 40 : 0;

        // 20% Symptom intensity
        score += (severity / 10) * 20;

        // 20% Comorbidity
        score += comorbidities.length > 0 ? 20 : 0;

        // 10% Duration
        score += durationDays > 3 ? 10 : 0;

        // 10% WHO/CDC evidence (Mocked base score based on matching known risks)
        score += 10;

        // Cap score at 100
        return Math.min(score, 100);
    }
}

class DoctorRecommendationAgent {
    recommend(organImpact, primarySymptom) {
        const defaultRec = "General Physician";
        const mapped = [];

        if (organImpact.heart > 30) mapped.push("Cardiology");
        if (organImpact.brain > 30) mapped.push("Neurology");
        if (organImpact.lungs > 30) mapped.push("Pulmonology");

        return mapped.length > 0 ? mapped[0] : defaultRec;
    }
}

class AppointmentAgent {
    async searchAndBook(specialization, location, userScore) {
        if (userScore >= 80) {
            return { erAlert: true, message: '🚨 ER ALERT: PLEASE GO TO THE NEAREST EMERGENCY ROOM IMMEDIATELY!' };
        }

        // Mocked nearest clinic search based on specialty
        const mockClinics = [
            { name: "City Health Care", distance: "2.1 miles", time: "10:30 AM" },
            { name: "Metro Specialist Center", distance: "4.5 miles", time: "01:00 PM" }
        ];

        return {
            erAlert: false,
            clinics: mockClinics,
            recommendedAction: userScore < 25 ? 'Self-care' : userScore <= 60 ? 'Book Specialist' : 'Urgent Visit'
        };
    }
}

module.exports = {
    SymptomAnalysisAgent,
    RiskScoringAgent,
    DoctorRecommendationAgent,
    AppointmentAgent
};
