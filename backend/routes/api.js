const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');

router.get('/health', profileController.getApiHealth);
router.get('/portfolio', profileController.getFullPortfolio);
router.get('/profile', profileController.getProfile);
router.get('/skills', profileController.getSkills);
router.get('/projects', profileController.getProjects);
router.get('/projects/:id', profileController.getProjectById);
router.post('/projects/:id/interact', profileController.trackProjectInteraction);
router.post('/stats/visit', profileController.trackVisit);
router.post('/contact', profileController.handleContactMessage);
router.get('/contact/summary', profileController.getMessagesSummary);

module.exports = router;
