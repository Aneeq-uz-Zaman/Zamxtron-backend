const express = require('express');
const router = express.Router();

// Agency info
router.get('/about', (req, res) => {
  res.json({
    name: 'ZAMXTRON',
    description: 'ZAMXTRON is a forward-thinking software agency committed to delivering cutting-edge digital solutions for startups, businesses, and enterprises. We specialize in transforming ideas into fully functional, scalable, and intelligent software products.',
    vision: 'To empower innovation and digital transformation by building software that’s simple, powerful, and impactful.',
    mission: 'To deliver top-quality, cost-effective software solutions by combining creativity, modern technology, and customer-focused service.'
  });
});

router.get('/services', (req, res) => {
  res.json({
    services: [
      'Web Development',
      'Mobile App Development',
      'Custom Software Solutions',
      'AI & Automation',
      'Cloud Services',
      'UI/UX Design',
      'SEO & Digital Marketing'
    ],
    details: {
      web: ['Frontend (React, Vue, HTML/CSS, Tailwind)', 'Backend (Node.js, Express, Django, Flask, Laravel)', 'Full Stack Development (MERN, MEVN, Django + React)'],
      mobile: ['Android (Java/Kotlin)', 'iOS (Swift)', 'Cross-platform (Flutter, React Native)'],
      custom: ['Business Automation Tools', 'ERP / CRM Systems', 'Data Processing & Scraping'],
      ai: ['AI Chatbots', 'Machine Learning Integrations', 'OCR & NLP Automation', 'Robotic Process Automation (RPA)'],
      cloud: ['Deployment (AWS, Azure, GCP, Vercel)', 'CI/CD Integration', 'Scalable Infrastructure Setup'],
      uiux: ['Website and Mobile App UI', 'Brand Identity Design', 'Prototyping with Figma/Adobe XD'],
      seo: ['Technical SEO', 'Google Analytics & Search Console', 'Performance Optimization']
    }
  });
});

router.get('/contact', (req, res) => {
  res.json({
    email: 'zamxtron@gmail.com',
    phone: '+92329-4865587',
    location: 'Lahore, Pakistan',
    instagram: '@zamxtron'
  });
});

module.exports = router;
