const http = require('http');
const app = require('./server');

const PORT = 5099;
const server = app.listen(PORT, () => {
  console.log(`Test server on ${PORT}`);
  runTests();
});

function req(method, path, body, token) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const options = {
      hostname: 'localhost', port: PORT, path, method,
      headers: { 'Content-Type': 'application/json', 'Content-Length': data ? Buffer.byteLength(data) : 0 }
    };
    if (token) options.headers.Authorization = 'Bearer ' + token;
    const r = http.request(options, res => {
      let raw = '';
      res.on('data', c => raw += c);
      res.on('end', () => resolve({ status: res.statusCode, body: raw ? JSON.parse(raw) : {} }));
    });
    r.on('error', reject);
    if (data) r.write(data);
    r.end();
  });
}

let tokenSeeker = '', tokenEmployer = '', tokenAdmin = '';
let jobId = '', appId = '';

async function runTests() {
  const pass = (name, cond) => console.log((cond ? 'PASS' : 'FAIL') + ' - ' + name);
  try {
    const h = await req('GET', '/api/health');
    pass('health', h.status === 200 && h.body.status === 'ok');

    const l1 = await req('POST', '/api/auth/login', { email: 'seeker@vua-kazi.dev', password: 'password123' });
    pass('login seeker', l1.status === 200 && !!l1.body.token);
    tokenSeeker = l1.body.token || '';

    const l2 = await req('POST', '/api/auth/login', { email: 'employer@vua-kazi.dev', password: 'password123' });
    pass('login employer', l2.status === 200 && !!l2.body.token);
    tokenEmployer = l2.body.token || '';

    const l3 = await req('POST', '/api/auth/login', { email: 'admin@vua-kazi.dev', password: 'password123' });
    pass('login admin', l3.status === 200 && !!l3.body.token);
    tokenAdmin = l3.body.token || '';

    const reg = await req('POST', '/api/auth/register', { name: 'Test User', email: 'test@example.com', password: 'password123', role: 'job_seeker' });
    pass('register', reg.status === 201 && !!reg.body.token);

    const jobs = await req('GET', '/api/jobs');
    pass('list jobs', jobs.status === 200 && Array.isArray(jobs.body.jobs) && jobs.body.jobs.length > 0);
    if (jobs.body.jobs.length) jobId = jobs.body.jobs[0].id;

    const cats = await req('GET', '/api/jobs/categories');
    pass('categories', cats.status === 200 && Array.isArray(cats.body.categories));

    const one = await req('GET', '/api/jobs/' + jobId);
    pass('single job', one.status === 200 && one.body.job.id == jobId);

    const search = await req('GET', '/api/jobs?q=Developer');
    pass('search jobs', search.status === 200);

    const apply = await req('POST', '/api/applications', { job_id: Number(jobId), cover_letter: 'I am interested.' }, tokenSeeker);
    pass('apply to job', apply.status === 201 && !!apply.body.application);
    if (apply.body.application) appId = apply.body.application.id;

    const dup = await req('POST', '/api/applications', { job_id: Number(jobId), cover_letter: 'x' }, tokenSeeker);
    pass('duplicate apply rejected', dup.status === 409);

    const mine = await req('GET', '/api/applications', null, tokenSeeker);
    pass('my applications', mine.status === 200 && Array.isArray(mine.body.applications));

    const empApps = await req('GET', '/api/applications', null, tokenEmployer);
    pass('employer applications', empApps.status === 200);

    const upd = await req('PATCH', '/api/applications/' + appId + '/status', { status: 'reviewed' }, tokenEmployer);
    pass('update application status', upd.status === 200 && upd.body.application.status === 'reviewed');

    const stats = await req('GET', '/api/users/applications/stats', null, tokenSeeker);
    pass('seeker stats', stats.status === 200);

    const adm = await req('GET', '/api/admin/stats', null, tokenAdmin);
    pass('admin stats', adm.status === 200 && typeof adm.body.stats.users === 'number');

    const newJob = await req('POST', '/api/jobs', {
      title: 'QA Engineer', company: 'TestCo', location: 'Remote',
      description: 'Test things.', requirements: 'Testing', category: 'Engineering', job_type: 'full-time', experience_level: 'mid'
    }, tokenEmployer);
    pass('employer creates job', newJob.status === 201);

    const forbid = await req('POST', '/api/jobs', { title: 'X', company: 'Y', location: 'Z', description: 'd' }, tokenSeeker);
    pass('seeker cannot create job', forbid.status === 403);

    const me = await req('GET', '/api/auth/me', null, tokenSeeker);
    pass('me endpoint', me.status === 200 && me.body.user.email === 'seeker@vua-kazi.dev');

    console.log('\nAll tests complete.');
  } catch (e) {
    console.error('TEST ERROR:', e.message);
  } finally {
    server.close();
    process.exit(0);
  }
}
