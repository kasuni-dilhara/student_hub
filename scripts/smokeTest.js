const base = 'http://localhost:5000';
const suffix = Date.now().toString(36);
const user = { name: 'Smoke Test', email: `smoketest-${suffix}@example.com`, password: 'Password123' };

async function req(path, opts = {}) {
  const url = base + path;
  const res = await fetch(url, opts);
  const body = await res.json().catch(() => null);
  return { status: res.status, body };
}

async function run() {
  try {
    console.log('Registering user...');
    let r = await req('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user),
    });
    console.log('Register:', r.status, r.body);

    console.log('Logging in...');
    r = await req('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: user.email, password: user.password }),
    });
    console.log('Login:', r.status, r.body);
    if (!r.body || !r.body.token) {
      console.error('Login failed, aborting');
      process.exit(1);
    }

    const token = r.body.token;

    console.log('Creating a task...');
    r = await req('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ title: 'Smoke test task', priority: 'medium', dueDate: new Date().toISOString(), status: 'pending' }),
    });
    console.log('Create task:', r.status, r.body);

    console.log('Listing tasks (search=Smoke)...');
    r = await fetch(base + '/api/tasks?page=1&limit=5&search=Smoke', { headers: { Authorization: `Bearer ${token}` } });
    const list = await r.json();
    console.log('List tasks:', r.status, list);

    console.log('Smoke test complete');
    process.exit(0);
  } catch (err) {
    console.error('Error during smoke tests:', err);
    process.exit(2);
  }
}

run();
