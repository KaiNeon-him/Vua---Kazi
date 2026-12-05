const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { store } = require('../db');

router.get('/stats', authenticate, authorize('admin'), (req, res) => {
  const users = store.table('users').all();
  const jobs = store.table('jobs').all();
  const applications = store.table('applications').all();
  const stats = {
    users: users.length,
    job_seekers: users.filter(u => u.role === 'job_seeker').length,
    employers: users.filter(u => u.role === 'employer').length,
    admins: users.filter(u => u.role === 'admin').length,
    jobs: jobs.length,
    active_jobs: jobs.filter(j => j.status === 'active').length,
    applications: applications.length,
  };
  res.json({ stats });
});

router.get('/users', authenticate, authorize('admin'), (req, res) => {
  const rows = store.table('users').find({}, { sort: 'created_at:desc' }).map(u => {
    const { password_hash, ...safe } = u;
    return safe;
  });
  res.json({ users: rows });
});

router.get('/jobs', authenticate, authorize('admin'), (req, res) => {
  const rows = store.table('jobs').find({}, { sort: 'created_at:desc' }).map(j => {
    const u = store.table('users').get(j.employer_id);
    return { ...j, employer_name: u ? u.name : null };
  });
  res.json({ jobs: rows });
});

router.patch('/users/:id/role', authenticate, authorize('admin'), (req, res) => {
  const { role } = req.body;
  if (!['job_seeker','employer','admin'].includes(role)) return res.status(400).json({ error: 'Invalid role' });
  store.table('users').update({ id: Number(req.params.id) }, { role });
  res.json({ success: true });
});

router.delete('/jobs/:id', authenticate, authorize('admin'), (req, res) => {
  store.table('jobs').remove({ id: Number(req.params.id) });
  res.json({ success: true });
});

module.exports = router;
