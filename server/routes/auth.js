const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { store } = require('../db');
const { authenticate, JWT_SECRET } = require('../middleware/auth');

const JWT_EXPIRES = '7d';

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES }
  );
}

router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('role').optional().isIn(['job_seeker', 'employer']).withMessage('Invalid role'),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, password, role = 'job_seeker' } = req.body;
    try {
      const existing = store.table('users').findOne({ email });
      if (existing) return res.status(409).json({ error: 'Email already registered' });

      const password_hash = bcrypt.hashSync(password, 10);
      const info = store.table('users').insert({ name, email, password_hash, role });
      const user = store.table('users').get(info.lastInsertRowid);
      const { password_hash: _, ...safe } = user;
      return res.status(201).json({ token: signToken(safe), user: safe });
    } catch (err) {
      return res.status(500).json({ error: 'Registration failed' });
    }
  }
);

router.post(
  '/login',
  [body('email').isEmail().normalizeEmail(), body('password').notEmpty()],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;
    const user = store.table('users').findOne({ email });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const valid = bcrypt.compareSync(password, user.password_hash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const { password_hash: _, ...safe } = user;
    return res.json({ token: signToken(safe), user: safe });
  }
);

router.get('/me', authenticate, (req, res) => {
  const user = store.table('users').get(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { password_hash, ...safe } = user;
  res.json({ user: safe });
});

router.patch('/me', authenticate, (req, res) => {
  const fields = ['name', 'phone', 'location', 'bio'];
  const changes = {};
  for (const f of fields) {
    if (req.body[f] !== undefined) changes[f] = req.body[f];
  }
  if (Object.keys(changes).length === 0) return res.status(400).json({ error: 'Nothing to update' });
  store.table('users').update({ id: req.user.id }, changes);
  const user = store.table('users').get(req.user.id);
  const { password_hash, ...safe } = user;
  res.json({ user: safe });
});

module.exports = router;
