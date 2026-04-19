const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Mock AI endpoint for suggesting tags, category and urgency
router.post('/suggest', auth, (req, res) => {
  const { title, description } = req.body;
  if (!title || !description) return res.status(400).json({ msg: 'Title and description required' });

  const text = (title + ' ' + description).toLowerCase();
  
  let category = 'General';
  if (text.includes('code') || text.includes('javascript') || text.includes('react') || text.includes('bug')) {
    category = 'Web Development';
  } else if (text.includes('design') || text.includes('figma') || text.includes('ui')) {
    category = 'Design';
  } else if (text.includes('career') || text.includes('interview') || text.includes('resume')) {
    category = 'Career';
  }

  let tags = [];
  ['javascript', 'react', 'git', 'github', 'css', 'html', 'python', 'figma', 'interview prep', 'debugging', 'portfolio', 'responsive'].forEach(tag => {
    if (text.includes(tag.toLowerCase())) {
      tags.push(tag);
    }
  });

  if(tags.length === 0) tags = ['Review', 'Advice'];

  let urgency = 'Low';
  if (text.includes('urgent') || text.includes('deadline') || text.includes('tomorrow') || text.includes('asap')) {
    urgency = 'High';
  } else if (text.includes('soon') || text.includes('help')) {
    urgency = 'Medium';
  }

  // Rewrite suggestion
  let rewriteSuggestion = `I'm struggling with ${title}. Could someone help me out? I've tried a few things but got stuck on: ${description.substring(0, 50)}...`;

  res.json({
    category,
    tags,
    urgency,
    rewriteSuggestion
  });
});

module.exports = router;
