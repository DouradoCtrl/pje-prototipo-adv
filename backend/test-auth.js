const { spawn } = require('child_process');
const path = require('path');

// Port to run test server
const TEST_PORT = 3001;
process.env.PORT = TEST_PORT;
process.env.JWT_SECRET = 'test-secret-123';

console.log('Spawning test server...');
const serverProcess = spawn('node', [path.join(__dirname, 'server.js')], {
  env: process.env,
  stdio: 'inherit'
});

// Wait for server to start
setTimeout(async () => {
  try {
    console.log('\n--- Running Backend Integration Tests ---\n');

    // Test 1: Register a new user
    console.log('Testing User Registration...');
    const registerRes = await fetch(`http://localhost:${TEST_PORT}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com', password: 'password123' })
    });
    const registerData = await registerRes.json();
    console.log('Registration status:', registerRes.status);
    console.log('Registration response:', registerData);
    if (registerRes.status !== 201) throw new Error('Registration failed!');

    // Test 2: Register existing user (should fail)
    console.log('\nTesting Duplicate Registration (Should Fail)...');
    const duplicateRes = await fetch(`http://localhost:${TEST_PORT}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com', password: 'password123' })
    });
    const duplicateData = await duplicateRes.json();
    console.log('Duplicate Reg status:', duplicateRes.status);
    console.log('Duplicate Reg response:', duplicateData);
    if (duplicateRes.status !== 400) throw new Error('Duplicate registration did not fail correctly!');

    // Test 3: Login with correct credentials
    console.log('\nTesting Login...');
    const loginRes = await fetch(`http://localhost:${TEST_PORT}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com', password: 'password123' })
    });
    const loginData = await loginRes.json();
    console.log('Login status:', loginRes.status);
    console.log('Login response:', loginData);
    if (loginRes.status !== 200 || !loginData.token) throw new Error('Login failed!');
    const token = loginData.token;

    // Test 4: Validate token via GET /api/auth/me
    console.log('\nTesting Token Validation (/api/auth/me)...');
    const meRes = await fetch(`http://localhost:${TEST_PORT}/api/auth/me`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const meData = await meRes.json();
    console.log('Validation status:', meRes.status);
    console.log('Validation response:', meData);
    if (meRes.status !== 200 || meData.user.email !== 'test@example.com') {
      throw new Error('Token validation failed!');
    }

    // Test 5: Login with wrong password (should fail)
    console.log('\nTesting Login with wrong password (Should Fail)...');
    const wrongLoginRes = await fetch(`http://localhost:${TEST_PORT}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com', password: 'wrongpassword' })
    });
    console.log('Wrong Login status:', wrongLoginRes.status);
    if (wrongLoginRes.status !== 401) throw new Error('Login with incorrect password did not fail!');

    console.log('\n✓ All backend tests passed successfully!');
    shutdown(0);
  } catch (error) {
    console.error('\n✗ Test suite failed:', error.message);
    shutdown(1);
  }
}, 2000);

function shutdown(exitCode) {
  console.log('Killing test server...');
  serverProcess.kill();
  process.exit(exitCode);
}
