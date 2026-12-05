export const API_BASE = '/api';

function headers(token) {
  const h = { 'Content-Type': 'application/json' };
  if (token) h.Authorization = 'Bearer ' + token;
  return h;
}

export async function request(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(API_BASE + path, {
    method, headers: headers(token), body: body ? JSON.stringify(body) : null,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const auth = {
  login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }),
  register: (user) => request('/auth/register', { method: 'POST', body: user }),
  me: (token) => request('/auth/me', { token }),
  update: (token, body) => request('/auth/me', { method: 'PATCH', body, token }),
};

export const jobs = {
  list: (params) => {
    const qs = new URLSearchParams(params).toString();
    return request('/jobs' + (qs ? '?' + qs : ''));
  },
  get: (id) => request('/jobs/' + id),
  categories: () => request('/jobs/categories'),
  create: (token, body) => request('/jobs', { method: 'POST', body, token }),
  update: (token, id, body) => request('/jobs/' + id, { method: 'PATCH', body, token }),
  remove: (token, id) => request('/jobs/' + id, { method: 'DELETE', token }),
};

export const applications = {
  list: (token) => request('/applications', { token }),
  get: (id, token) => request('/applications/' + id, { token }),
  create: (token, body) => request('/applications', { method: 'POST', body, token }),
  updateStatus: (token, id, status) => request('/applications/' + id + '/status', { method: 'PATCH', body: { status }, token }),
  remove: (token, id) => request('/applications/' + id, { method: 'DELETE', token }),
};

export const users = {
  employers: (token) => request('/users/employers', { token }),
  employer: (id, token) => request('/users/employers/' + id, { token }),
  myJobs: (token) => request('/users/jobs/mine', { token }),
  resumes: (token) => request('/users/me/resumes', { token }),
  stats: (token) => request('/users/applications/stats', { token }),
};

export const admin = {
  stats: (token) => request('/admin/stats', { token }),
  users: (token) => request('/admin/users', { token }),
  jobs: (token) => request('/admin/jobs', { token }),
  setRole: (token, id, role) => request('/admin/users/' + id + '/role', { method: 'PATCH', body: { role }, token }),
  removeJob: (token, id) => request('/admin/jobs/' + id, { method: 'DELETE', token }),
};
