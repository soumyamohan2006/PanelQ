import { Request, Response } from 'express';
import InterviewResult from '../models/InterviewResult';

// Mock questions
const questions = [
  // Technical Questions
  { questionId: 't1', questionText: 'What is polymorphism and how is it implemented in your favorite language?', category: 'technical' },
  { questionId: 't2', questionText: 'Explain the concept of encapsulation and why it is important in software design.', category: 'technical' },
  { questionId: 't3', questionText: 'What is the difference between a process and a thread?', category: 'technical' },
  { questionId: 't4', questionText: 'Describe how a RESTful API works and its key principles.', category: 'technical' },
  { questionId: 't5', questionText: 'What are the main differences between SQL and NoSQL databases?', category: 'technical' },
  { questionId: 't6', questionText: 'Explain the concept of Big O notation and why it matters for algorithm analysis.', category: 'technical' },

  // Behavioral Questions
  { questionId: 'b1', questionText: 'Tell me about a time you faced a significant challenge at work and how you overcame it.', category: 'behavioral' },
  { questionId: 'b2', questionText: 'Describe a situation where you had to work with a difficult team member. How did you handle it?', category: 'behavioral' },
  { questionId: 'b3', questionText: 'Give an example of a time you went above and beyond your job requirements.', category: 'behavioral' },
  { questionId: 'b4', questionText: 'Tell me about a time you made a mistake. What did you learn from it?', category: 'behavioral' },
  { questionId: 'b5', questionText: 'Describe a project you are particularly proud of and your specific contribution to it.', category: 'behavioral' },
  { questionId: 'b6', questionText: 'How do you prioritize your tasks when you have multiple deadlines?', category: 'behavioral' },

  // HR / General Questions
  { questionId: 'h1', questionText: 'Tell me about yourself and your career journey so far.', category: 'hr' },
  { questionId: 'h2', questionText: 'What are your greatest professional strengths and weaknesses?', category: 'hr' },
  { questionId: 'h3', questionText: 'Where do you see yourself in five years?', category: 'hr' },
  { questionId: 'h4', questionText: 'Why do you want to work for our company specifically?', category: 'hr' },
  { questionId: 'h5', questionText: 'How do you handle high-pressure situations or tight deadlines?', category: 'hr' },
  { questionId: 'h6', questionText: 'What kind of work environment do you thrive in?', category: 'hr' },
];

export const getQuestions = (req: Request, res: Response) => {
  const { type } = req.query;
  
  let filteredQuestions = questions;
  if (type) {
    // If a specific type is requested, we give them questions of that type
    // We can also mix in some general HR questions if needed, but the user asked for 5 different questions each
    filteredQuestions = questions.filter(q => q.category === type);
    
    // If we want to ensure at least 5 questions, and we have enough in each category, this works.
    // If a category has fewer than 5, we could fallback or mix. 
    // But I've added 6 to each, so it's safe.
  }

  res.json({ 
    questions: filteredQuestions.map(q => q.questionText) 
  });
};

// Simple AI Evaluation Logic
const evaluateAnswers = (answers: any[]) => {
  // Simulated evaluation
  const score = Math.floor(Math.random() * 41) + 60; // 60-100
  const communicationScore = Math.floor(Math.random() * 31) + 70;
  const technicalScore = Math.floor(Math.random() * 31) + 70;
  const confidenceScore = Math.floor(Math.random() * 31) + 70;

  let feedback = "Good technical explanation but communication can improve.";
  if (score > 85) {
    feedback = "Excellent performance! Your technical knowledge and communication are top-notch.";
  } else if (score < 70) {
    feedback = "Needs improvement in technical depth and clarity of expression.";
  }

  return {
    score,
    communicationScore,
    technicalScore,
    confidenceScore,
    feedback,
  };
};

export const submitInterview = async (req: any, res: Response) => {
  const { answers, score, feedback, communicationScore, technicalScore, confidenceScore } = req.body;
  const userId = req.user?._id;

  if (!userId) {
    return res.status(401).json({ message: 'User not authenticated' });
  }

  try {
    // If scores are provided by frontend (Real AI), use them. 
    // Otherwise fallback to simulation (though frontend should now always provide them).
    const finalScore = score !== undefined ? score : Math.floor(Math.random() * 41) + 60;
    const finalFeedback = feedback || "Good technical explanation but communication can improve.";
    const finalComm = communicationScore !== undefined ? communicationScore : Math.floor(Math.random() * 31) + 70;
    const finalTech = technicalScore !== undefined ? technicalScore : Math.floor(Math.random() * 31) + 70;
    const finalConf = confidenceScore !== undefined ? confidenceScore : Math.floor(Math.random() * 31) + 70;

    const result = await InterviewResult.create({
      userId,
      answers,
      score: finalScore,
      feedback: finalFeedback,
      communicationScore: finalComm,
      technicalScore: finalTech,
      confidenceScore: finalConf,
    });

    res.status(201).json(result);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getResults = async (req: Request, res: Response) => {
  const { userId } = req.params;

  try {
    const results = await InterviewResult.find({ userId }).sort({ date: -1 });
    res.json(results);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
