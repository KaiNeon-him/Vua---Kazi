const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { store } = require('../db');

router.get('/me/resumes', authenticate, authorize('job_seeker'), (req, res) => {
  const rows = store.table('resumes').find({ user_id: req.user.id }, { sort: 'created_at:desc' });
  res.json({ resumes: rows });
});

router.get('/employers', authenticate, (req, res) => {
  const companies = store.table('companies').find({}, { sort: 'created_at:desc' }).map(c => {
    const user = store.table('users').get(c.user_id);
    return { ...c, contact_name: user ? user.name : null, contact_email: user ? user.email : null };
  });
  res.json({ employers: companies });
});

router.get('/employers/:id', authenticate, (req, res) => {
  const company = store.table('companies').get(Number(req.params.id));
  if (!company) return res.status(404).json({ error: 'Employer not found' });
  const user = store.table('users').get(company.user_id);
  const jobs = store.table('jobs').find({ company_id: company.id, status: 'active' }, { sort: 'created_at:desc' });
  res.json({ employer: { ...company, contact_name: user ? user.name : null, contact_email: user ? user.email : null }, jobs });
});

router.get('/jobs/mine', authenticate, authorize('employer'), (req, res) => {
  const rows = store.table('jobs').find({ employer_id: req.user.id }, { sort: 'created_at:desc' });
  res.json({ jobs: rows });
});

router.get('/applications/stats', authenticate, (req, res) => {
  if (req.user.role === 'job_seeker') {
    const all = store.table('applications').find({ user_id: req.user.id });
    const byStatus = {};
    for (const a of all) byStatus[a.status] = (byStatus[a.status] || 0) + 1;
    res.json({ total: all.length, byStatus });
  } else if (req.user.role === 'employer') {
    const myJobs = store.table('jobs').find({ employer_id: req.user.id }).map(j => j.id);
    const all = store.table('applications').find().filter(a => myJobs.includes(a.job_id));
    const byStatus = {};
    for (const a of all) byStatus[a.status] = (byStatus[a.status] || 0) + 1;
    res.json({ total: all.length, byStatus });
  } else {
    res.json({ total: 0, byStatus: {} });
  }
});

module.exports = router;
