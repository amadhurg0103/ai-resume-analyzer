const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const Analysis = require('../models/Analysis');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post('/analyze', async (req, res) => {
  const { resume, jobDescription } = req.body;

  if (!resume || !jobDescription) {
    return res.status(400).json({ error: 'Resume and job description are required.' });
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Compare the following resume with the job description and return a JSON object with exactly these fields:
- "match_score": a number from 0 to 100
- "missing_skills": an array of missing skills
- "suggestions": an array of actionable suggestions

Resume:
${resume}

Job Description:
${jobDescription}

Return JSON only. No extra text.`;

    const result = await model.generateContent(prompt);
    const raw = result.response.text();

    // Clean response and parse JSON
    const cleaned = raw.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);

    // Save to MongoDB
    const saved = await Analysis.create({
      resume,
      jobDescription,
      matchScore: parsed.match_score,
      missingSkills: parsed.missing_skills,
      suggestions: parsed.suggestions
    });

    res.json({
      id: saved._id,
      match_score: parsed.match_score,
      missing_skills: parsed.missing_skills,
      suggestions: parsed.suggestions
    });

  } catch (err) {
    console.error('Analysis error:', err.message);
    console.error(err);
    res.status(500).json({ error: err.message || 'Something went wrong. Please try again.' });
  }
});

module.exports = router;