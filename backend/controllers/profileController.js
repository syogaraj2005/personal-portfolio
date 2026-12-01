const store = require('../data/portfolioStore');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const contactRateMap = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxRequests = 5;
  const timestamps = (contactRateMap.get(ip) || []).filter((ts) => now - ts < windowMs);
  if (timestamps.length >= maxRequests) {
    return true;
  }
  timestamps.push(now);
  contactRateMap.set(ip, timestamps);
  return false;
}

exports.getApiHealth = (req, res) => {
  const stats = store.getStats();
  const msgSummary = store.getMessagesSummary();
  res.status(200).json({
    success: true,
    status: 'online',
    timestamp: new Date().toISOString(),
    data: {
      portfolioVisits: stats.portfolioVisits,
      projectCount: store.PROJECTS_DATA.length,
      skillCount: store.SKILLS_DATA.length,
      totalMessages: msgSummary.totalMessages
    }
  });
};

exports.getFullPortfolio = (req, res) => {
  const stats = store.getStats();
  res.status(200).json({
    success: true,
    data: {
      profile: store.PROFILE_DATA,
      skills: store.SKILLS_DATA,
      experiences: store.EXPERIENCES_DATA,
      certifications: store.CERTIFICATIONS_DATA,
      projects: store.getProjectsWithStats(),
      stats: {
        portfolioVisits: stats.portfolioVisits,
        updatedAt: stats.updatedAt
      }
    }
  });
};

exports.getProfile = (req, res) => {
  res.status(200).json({
    success: true,
    data: store.PROFILE_DATA
  });
};

exports.getSkills = (req, res) => {
  res.status(200).json({
    success: true,
    data: store.SKILLS_DATA
  });
};

exports.getProjects = (req, res) => {
  res.status(200).json({
    success: true,
    data: store.getProjectsWithStats()
  });
};

exports.getProjectById = (req, res) => {
  const { id } = req.params;
  const project = store.getProjectsWithStats().find((p) => p.id === id);
  if (!project) {
    return res.status(404).json({
      success: false,
      message: `Project '${id}' not found`
    });
  }
  return res.status(200).json({
    success: true,
    data: project
  });
};

exports.trackProjectInteraction = (req, res) => {
  const { id } = req.params;
  const rawAction = req.body?.action;
  if (rawAction !== undefined && rawAction !== 'view' && rawAction !== 'like') {
    return res.status(400).json({
      success: false,
      message: "Invalid interaction action. Expected 'view' or 'like'."
    });
  }

  const action = rawAction === 'like' ? 'like' : 'view';
  const metrics = store.recordProjectInteraction(id, action);

  if (!metrics) {
    return res.status(404).json({
      success: false,
      message: `Project '${id}' not found`
    });
  }

  return res.status(200).json({
    success: true,
    data: { id, action, metrics }
  });
};

exports.trackVisit = (req, res) => {
  const stats = store.incrementPortfolioVisit();
  return res.status(200).json({
    success: true,
    data: { portfolioVisits: stats.portfolioVisits }
  });
};

exports.handleContactMessage = (req, res) => {
  const clientIp = req.ip || req.socket?.remoteAddress || 'local';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      success: false,
      message: 'Too many messages sent recently. Please try again in a few minutes.'
    });
  }

  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  if (name.length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Please enter your name (at least 2 characters).'
    });
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.'
    });
  }
  if (message.length < 8) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a short message (at least 8 characters).'
    });
  }
  if (message.length > 2000) {
    return res.status(400).json({
      success: false,
      message: 'Message is too long (maximum 2000 characters).'
    });
  }

  const saved = store.saveContactMessage({ name, email, subject, message });
  console.log(`[Contact Saved] ${saved.referenceId} | ${saved.name} <${saved.email}> | ${saved.subject}`);

  return res.status(201).json({
    success: true,
    message: 'Thank you for reaching out! Your message has been saved.',
    data: {
      referenceId: saved.referenceId,
      createdAt: saved.createdAt
    }
  });
};

exports.getMessagesSummary = (req, res) => {
  res.status(200).json({
    success: true,
    data: store.getMessagesSummary()
  });
};
