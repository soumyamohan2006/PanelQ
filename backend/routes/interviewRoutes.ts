import express from 'express';
import { getQuestions, submitInterview, getResults } from '../controllers/interviewController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/questions', getQuestions);
router.post('/interview/submit', protect, submitInterview);
router.get('/results/:userId', protect, getResults);

export default router;
