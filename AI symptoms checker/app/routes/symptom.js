const express = require('express');
const router = express.Router();
const SymptomSession = require('../models/SymptomSession');
// const requireAuth = require('../auth/requireAuth'); // mock middleware
const {
    SymptomAnalysisAgent,
    RiskScoringAgent,
    DoctorRecommendationAgent,
    AppointmentAgent
} = require('../agents/AgentWorkflows');

router.post('/triage', async (req, res) => {
    try {
        const { primarySymptom, age, gender, severity, durationDays, comorbidities, userId } = req.body;

        // Step 1: Agent - Symptom Analysis
        const analyzer = new SymptomAnalysisAgent();
        const analysis = await analyzer.analyze(primarySymptom, age, gender);

        // Step 2: Agent - Risk Scoring
        const riskScorer = new RiskScoringAgent();
        const riskScore = riskScorer.scoreRisk(analysis, severity, durationDays, comorbidities || []);

        // Step 3: Agent - Doctor Recommendation
        const docRec = new DoctorRecommendationAgent();
        const specialization = docRec.recommend(analysis.organImpact, primarySymptom);

        // Step 4: Agent - Appointment & ER Action
        const appointmentAgent = new AppointmentAgent();
        const triageAction = await appointmentAgent.searchAndBook(specialization, 'default_location', riskScore);

        // Save session in MongoDB
        const session = await SymptomSession.create({
            userId: userId || null,
            primarySymptom,
            severity,
            duration: durationDays + " days",
            redFlags: analysis.redFlags,
            riskScore,
            doctorType: specialization,
            organImpact: analysis.organImpact
        });

        res.status(200).json({
            sessionId: session._id,
            analysis,
            riskScore,
            specialization,
            triageAction
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/analytics', async (req, res) => {
    try {
        // Use parallel execution for faster response
        const [totalSessions, recentSessions, stats] = await Promise.all([
            SymptomSession.countDocuments().lean(),
            SymptomSession.find()
                .sort({ createdAt: -1 })
                .limit(10)
                .select('primarySymptom riskScore createdAt') // Forecast only needed fields
                .lean(),
            SymptomSession.aggregate([
                {
                    $group: {
                        _id: null,
                        avgRisk: { $avg: "$riskScore" },
                        highRiskCount: {
                            $sum: { $cond: [{ $gte: ["$riskScore", 70] }, 1, 0] }
                        }
                    }
                }
            ])
        ]);

        res.json({
            totalSessions,
            recentSessions,
            stats: stats[0] || { avgRisk: 0, highRiskCount: 0 }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
