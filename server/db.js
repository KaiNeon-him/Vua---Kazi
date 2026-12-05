const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_FILE = path.join(__dirname, 'data.json');

const DEFAULT_TABLES = [
  'users', 'companies', 'jobs', 'resumes', 'applications', 'job_alerts', 'messages'
];

function load() {
  if (!fs.existsSync(DATA_FILE)) {
    const data = {};
    for (const t of DEFAULT_TABLES) data[t] = [];
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    return data;
  }
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (e) {
    const data = {};
    for (const t of DEFAULT_TABLES) data[t] = [];
    return data;
  }
}

let data = load();

function save() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function nextId(table) {
  const rows = data[table] || [];
  let max = 0;
  for (const r of rows) if (r.id > max) max = r.id;
  return max + 1;
}

function matchRow(row, query) {
  // $or: row matches if ANY sub-query matches
  if (query.$or && Array.isArray(query.$or)) {
    if (!query.$or.some(sub => matchRow(row, sub))) return false;
  }
  // $and: row matches if ALL sub-queries match
  if (query.$and && Array.isArray(query.$and)) {
    if (!query.$and.every(sub => matchRow(row, sub))) return false;
  }
  for (const [key, val] of Object.entries(query)) {
    if (key.startsWith('$')) continue;
    const rowVal = row[key];
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      // operator object e.g. { $like: '...', $gte: 5 }
      for (const [op, opVal] of Object.entries(val)) {
        if (op === '$like') {
          if (!String(rowVal || '').toLowerCase().includes(String(opVal).toLowerCase())) return false;
        } else if (op === '$gte') {
          if (!(rowVal >= opVal)) return false;
        } else if (op === '$lte') {
          if (!(rowVal <= opVal)) return false;
        } else if (op === '$gt') {
          if (!(rowVal > opVal)) return false;
        } else if (op === '$lt') {
          if (!(rowVal < opVal)) return false;
        } else if (op === '$in') {
          if (!Array.isArray(opVal) || !opVal.includes(rowVal)) return false;
        } else if (op === '$ne') {
          if (rowVal === opVal) return false;
        }
      }
    } else {
      if (rowVal !== val) return false;
    }
  }
  return true;
}

const store = {
  table(name) {
    const rows = data[name] || [];
    return {
      find(query = {}, opts = {}) {
        let result = rows.filter(r => matchRow(r, query));
        if (opts.sort) {
          const [field, dir = 'asc'] = opts.sort.split(':');
          result.sort((a, b) => {
            const av = a[field], bv = b[field];
            if (av == null) return dir === 'asc' ? 1 : -1;
            if (bv == null) return dir === 'asc' ? -1 : 1;
            if (av < bv) return dir === 'asc' ? -1 : 1;
            if (av > bv) return dir === 'asc' ? 1 : -1;
            return 0;
          });
        }
        if (opts.limit) result = result.slice(0, opts.limit);
        if (opts.offset) result = result.slice(opts.offset);
        return result;
      },
      findOne(query) {
        const found = rows.find(r => matchRow(r, query));
        return found || null;
      },
      insert(doc) {
        const id = nextId(name);
        const now = new Date().toISOString();
        const row = { id, ...doc, created_at: doc.created_at || now, updated_at: now };
        rows.push(row);
        save();
        return { lastInsertRowid: id, changes: 1 };
      },
      update(query, changes) {
        let changesCount = 0;
        for (const r of rows) {
          if (matchRow(r, query)) {
            Object.assign(r, changes, { updated_at: new Date().toISOString() });
            changesCount++;
          }
        }
        if (changesCount) save();
        return { changes: changesCount };
      },
      remove(query) {
        let removed = 0;
        for (let i = rows.length - 1; i >= 0; i--) {
          if (matchRow(rows[i], query)) {
            rows.splice(i, 1);
            removed++;
          }
        }
        if (removed) save();
        return { changes: removed };
      },
      count(query = {}) {
        return rows.filter(r => matchRow(r, query)).length;
      },
      all() { return [...rows]; },
      get(id) { return rows.find(r => r.id === id) || null; }
    };
  },
  exec() { /* no-op: tables created on demand */ },
  prepare() {
    return {
      get: (...args) => { throw new Error('Use store.table() methods instead of raw SQL'); },
      all: (...args) => { throw new Error('Use store.table() methods instead of raw SQL'); },
      run: (...args) => { throw new Error('Use store.table() methods instead of raw SQL'); }
    };
  },
  save
};

function init() {
  // Ensure tables exist
  for (const t of DEFAULT_TABLES) {
    if (!data[t]) data[t] = [];
  }
  save();

  if (store.table('users').count() === 0) {
    const hash = bcrypt.hashSync('password123', 10);
    const admin = store.table('users').insert({ name: 'Neon Admin', email: 'admin@vua-kazi.dev', password_hash: hash, role: 'admin', location: 'Remote', bio: 'Platform administrator' });
    const seeker = store.table('users').insert({ name: 'Alex Jobseeker', email: 'seeker@vua-kazi.dev', password_hash: hash, role: 'job_seeker', location: 'Nairobi, Kenya', bio: 'Software developer looking for opportunities' });
    const employer = store.table('users').insert({ name: 'TechCorp Hiring', email: 'employer@vua-kazi.dev', password_hash: hash, role: 'employer', location: 'Nairobi, Kenya', bio: 'Hiring team at TechCorp' });

    const empId = employer.lastInsertRowid;
    store.table('companies').insert({ user_id: empId, name: 'TechCorp', description: 'Leading tech company building the future.', location: 'Nairobi, Kenya', industry: 'Technology', verified: 1 });

    const now = Date.now();
    const sixtyDays = new Date(now + 60 * 24 * 60 * 60 * 1000).toISOString();
    const jobs = [
      { employer_id: empId, company_id: 1, title: 'Frontend Developer', company: 'TechCorp', location: 'Nairobi, Kenya', salary_min: 80000, salary_max: 140000, salary_type: 'yearly', description: 'Build responsive user interfaces with React.', requirements: 'React, TypeScript, Tailwind CSS, JavaScript', responsibilities: 'Develop features, collaborate with design, write tests', category: 'Engineering', job_type: 'full-time', experience_level: 'mid', status: 'active', expires_at: sixtyDays },
      { employer_id: empId, company_id: 1, title: 'Backend Engineer', company: 'TechCorp', location: 'Remote', salary_min: 100000, salary_max: 170000, salary_type: 'yearly', description: 'Design and maintain REST APIs and services.', requirements: 'Node.js, PostgreSQL, Redis, AWS', responsibilities: 'Build APIs, optimize queries, mentor juniors', category: 'Engineering', job_type: 'full-time', experience_level: 'senior', status: 'active', expires_at: sixtyDays },
      { employer_id: empId, company_id: 1, title: 'Product Designer', company: 'TechCorp', location: 'Nairobi, Kenya', salary_min: 70000, salary_max: 120000, salary_type: 'yearly', description: 'Create intuitive product experiences.', requirements: 'Figma, UX research, Prototyping, Design systems', responsibilities: 'Design flows, run user tests, hand off to devs', category: 'Design', job_type: 'full-time', experience_level: 'mid', status: 'active', expires_at: sixtyDays },
      { employer_id: empId, company_id: 1, title: 'Data Entry Clerk', company: 'TechCorp', location: 'Mombasa, Kenya', salary_min: 30000, salary_max: 50000, salary_type: 'yearly', description: 'Accurate data entry and record keeping.', requirements: 'Typing, Excel, Attention to detail', responsibilities: 'Enter records, maintain databases, verify accuracy', category: 'Administration', job_type: 'part-time', experience_level: 'entry', status: 'active', expires_at: sixtyDays },
    ];
    for (const j of jobs) store.table('jobs').insert(j);
    console.log('Seeded demo data. Demo users: admin@vua-kazi.dev, seeker@vua-kazi.dev, employer@vua-kazi.dev (password: password123)');
  }
}

module.exports = { store, init };

