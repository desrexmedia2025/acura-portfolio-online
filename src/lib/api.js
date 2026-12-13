const KEY = 'acurastudio.admin.pass';

export const getPass = () => sessionStorage.getItem(KEY) || '';
export const setPass = (value) => sessionStorage.setItem(KEY, value);
export const clearPass = () => sessionStorage.removeItem(KEY);

async function request(path, { method = 'GET', body, admin = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (admin) headers['x-admin-password'] = getPass();

  const res = await fetch(path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  let payload = {};
  try {
    payload = await res.json();
  } catch {
    /* empty body */
  }

  if (!res.ok) {
    const error = new Error(payload.error || `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return payload;
}

// --- public -------------------------------------------------------------
export const fetchSite = () => request('/api/content');

/** Cheap change probe — returns a short stamp that moves when content is saved. */
export const fetchRevision = async () => {
  const res = await fetch('/api/revision', { cache: 'no-store' });
  if (!res.ok) throw new Error(`revision ${res.status}`);
  const { revision } = await res.json();
  return revision;
};

// --- admin --------------------------------------------------------------
// Verify the password against an endpoint that does the real check.
// /api/admin/content is authoritative and always deployed, so a successful
// read there proves the password is right even if the login route is stale.
export const checkLogin = async () => {
  try {
    await request('/api/admin/content', { admin: true });
    return { ok: true };
  } catch (err) {
    // Older deployments may not expose that route; fall back to the login ack.
    if (err.status === 404 || err.status === 405) {
      return request('/api/admin/login', { method: 'POST', admin: true });
    }
    throw err;
  }
};
export const saveContent = (content, baseVersion) =>
  request('/api/admin/content', {
    method: 'PUT',
    body: { content, baseVersion: baseVersion ?? content?.contentVersion ?? null },
    admin: true,
  });
export const createProject = (project) =>
  request('/api/projects', { method: 'POST', body: project, admin: true });
export const updateProject = (id, patch) =>
  request(`/api/projects/${encodeURIComponent(id)}`, { method: 'PATCH', body: patch, admin: true });
export const deleteProject = (id) =>
  request(`/api/projects/${encodeURIComponent(id)}`, { method: 'DELETE', admin: true });
export const fetchLibrary = () => request('/api/library');
export const deleteUpload = (id) =>
  request(`/api/uploads/${encodeURIComponent(id)}`, { method: 'DELETE', admin: true });

export const uploadImage = async (file) => {
  // Prefer multipart — Vercel caps JSON request bodies at 4.5 MB.
  const form = new FormData();
  form.append('file', file);
  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: { 'x-admin-password': getPass() },
    body: form,
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(payload.error || `Upload failed (${res.status})`);

  // Fallback for static hosts / older dev API that only accepts JSON.
  if (res.status === 415 || !payload.upload) {
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Could not read that file.'));
      reader.readAsDataURL(file);
    });
    const retry = await request('/api/upload', {
      method: 'POST',
      body: { name: file.name, mime: file.type || 'image/jpeg', dataUrl },
      admin: true,
    });
    return retry.upload;
  }
  return payload.upload;
};
