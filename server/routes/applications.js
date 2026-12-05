const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { store } = require('../db');
const { authenticate, authorize } = require('../middleware/auth');

function jobOf(application) {
  return store.table('jobs').get(application.job_id);
}

router.get('/', authenticate, (req, res) => {
  let rows;
  if (req.user.role === 'job_seeker') {
    rows = store.table('applications').find({ user_id: req.user.id }, { sort: 'applied_at:desc' });
  } else if (req.user.role === 'employer') {
    const myJobs = store.table('jobs').find({ employer_id: req.user.id }).map(j => j.id);
    rows = store.table('applications').find().filter(a => myJobs.includes(a.job_id));
    rows.sort((a, b) => new Date(b.applied_at) - new Date(a.applied_at));
  } else {
    rows = store.table('applications').find({}, { sort: 'applied_at:desc' });
  }
  const enriched = rows.map(a => {
    const job = jobOf(a);
    const applicant = store.table('users').get(a.user_id);
    return {
      ...a,
      job: job ? { id: job.id, title: job.title, company: job.company, location: job.location, salary_min: job.salary_min, salary_max: job.salary_max, salary_type: job.salary_type, category: job.category, job_type: job.job_type } : null,
      applicant: applicant ? { name: applicant.name, email: applicant.email, location: applicant.location } : null
    };
  });
  res.json({ applications: enriched });
});

router.get('/:id', authenticate, (req, res) => {
  const application = store.table('applications').get(Number(req.params.id));
  if (!application) return res.status(404).json({ error: 'Application not found' });
  if (req.user.role === 'job_seeker' && application.user_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  if (req.user.role === 'employer') {
    const job = jobOf(application);
    if (!job || job.employer_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  }
  const job = jobOf(application);
  const applicant = store.table('users').get(application.user_id);
  res.json({ application: { ...application, job, applicant } });
});

router.post(
  '/',
  authenticate,
  authorize('job_seeker'),
  [body('job_id').isInt(), body('cover_letter').optional().trim()],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { job_id, cover_letter, resume_id } = req.body;
    const job = store.table('jobs').get(job_id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (job.status !== 'active') return res.status(400).json({ error: 'Job is not accepting applications' });

    const existing = store.table('applications').findOne({ job_id, user_id: req.user.id });
    if (existing) return res.status(409).json({ error: 'Already applied to this job' });

    const info = store.table('applications').insert({
      job_id, user_id: req.user.id, resume_id: resume_id || null, cover_letter: cover_letter || null, status: 'applied'
    });
    const application = store.table('applications').get(info.lastInsertRowid);
    res.status(201).json({ application });
  }
);

router.patch(
  '/:id/status',
  authenticate,
  authorize('employer', 'admin'),
  [body('status').isIn(['applied','reviewed','interview','rejected','hired','withdrawn'])],
  (req, res) => {
    const application = store.table('applications').get(Number(req.params.id));
    if (!application) return res.status(404).json({ error: 'Application not found' });
    const job = jobOf(application);
    if (req.user.role === 'employer' && (!job || job.employer_id !== req.user.id)) {
      return res.status(403).json({ error: 'Not authorized' });
    }
    store.table('applications').update({ id: application.id }, { status: req.body.status });
    const updated = store.table('applications').get(application.id);
    res.json({ application: updated });
  }
);

router.delete(
  '/:id',
  authenticate,
  authorize('job_seeker'),
  (req, res) => {
    const application = store.table('applications').get(Number(req.params.id));
    if (!application) return res.status(404).json({ error: 'Application not found' });
    if (application.user_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });
    store.table('applications').remove({ id: application.id });
    res.json({ success: true });
  }
);

module.exports = router;
