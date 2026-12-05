const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { store } = require('../db');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', (req, res) => {
  const {
    q, location, category, job_type, experience_level, salary_min, salary_max,
    remote, page = 1, limit = 20, sort = 'created_at'
  } = req.query;

  const query = { status: 'active' };
  if (q) {
    query.$or = [
      { title: { $like: q } },
      { company: { $like: q } },
      { description: { $like: q } },
      { requirements: { $like: q } }
    ];
  }
  if (location) query.location = { $like: location };
  if (category) query.category = category;
  if (job_type) query.job_type = job_type;
  if (experience_level) query.experience_level = experience_level;
  if (salary_min) query.salary_max = { $gte: Number(salary_min) };
  if (salary_max) query.salary_min = { $lte: Number(salary_max) };
  if (remote === 'true') query.location = { $like: 'remote' };

  const pageNum = Math.max(1, parseInt(page) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit) || 20));
  const offset = (pageNum - 1) * limitNum;

  const allowedSorts = ['created_at', 'title', 'salary_min', 'salary_max'];
  const orderBy = allowedSorts.includes(sort) ? sort : 'created_at';

  const total = store.table('jobs').count(query);
  const jobs = store.table('jobs').find(query, { sort: `${orderBy}:desc`, limit: limitNum, offset });

  res.json({ jobs, total, page: pageNum, limit: limitNum, pages: Math.ceil(total / limitNum) });
});

router.get('/categories', (req, res) => {
  const rows = store.table('jobs').all();
  const cats = [...new Set(rows.map(r => r.category).filter(Boolean))];
  res.json({ categories: cats });
});

router.get('/:id', (req, res) => {
  const job = store.table('jobs').get(Number(req.params.id));
  if (!job) return res.status(404).json({ error: 'Job not found' });
  let company = null;
  if (job.company_id) {
    company = store.table('companies').get(job.company_id);
  }
  res.json({ job: { ...job, company } });
});

router.post(
  '/',
  authenticate,
  authorize('employer', 'admin'),
  [
    body('title').trim().notEmpty(),
    body('company').trim().notEmpty(),
    body('location').trim().notEmpty(),
    body('description').trim().notEmpty(),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const {
      title, company, location, salary_min, salary_max, salary_type = 'yearly',
      description, requirements, responsibilities, category, job_type = 'full-time',
      experience_level, company_id, expires_at
    } = req.body;

    const info = store.table('jobs').insert({
      employer_id: req.user.id,
      company_id: company_id || null,
      title, company, location,
      salary_min: salary_min ? Number(salary_min) : null,
      salary_max: salary_max ? Number(salary_max) : null,
      salary_type,
      description,
      requirements: requirements || null,
      responsibilities: responsibilities || null,
      category: category || null,
      job_type,
      experience_level: experience_level || null,
      status: 'active',
      expires_at: expires_at || null
    });

    const job = store.table('jobs').get(info.lastInsertRowid);
    res.status(201).json({ job });
  }
);

router.patch(
  '/:id',
  authenticate,
  (req, res) => {
    const job = store.table('jobs').get(Number(req.params.id));
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (job.employer_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to edit this job' });
    }

    const fields = ['title','company','location','salary_min','salary_max','salary_type','description','requirements','responsibilities','category','job_type','experience_level','status','expires_at'];
    const changes = {};
    for (const f of fields) {
      if (req.body[f] !== undefined) changes[f] = req.body[f];
    }
    if (Object.keys(changes).length === 0) return res.status(400).json({ error: 'Nothing to update' });
    store.table('jobs').update({ id: job.id }, changes);
    const updated = store.table('jobs').get(job.id);
    res.json({ job: updated });
  }
);

router.delete(
  '/:id',
  authenticate,
  (req, res) => {
    const job = store.table('jobs').get(Number(req.params.id));
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (job.employer_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to delete this job' });
    }
    store.table('jobs').remove({ id: job.id });
    res.json({ success: true });
  }
);

module.exports = router;
