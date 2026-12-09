import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerSchema } from '../src/routes/auth.js';

test('citizen registration defaults role to citizen and requires no department', () => {
  const parsed = registerSchema.parse({
    name: 'Asha Devi',
    email: 'asha@example.com',
    password: 'password123',
  });
  assert.equal(parsed.role, 'citizen');
  assert.equal(parsed.department, '');
});

test('official registration requires a department', () => {
  assert.throws(
    () =>
      registerSchema.parse({
        name: 'Ravi Kumar',
        email: 'ravi@example.com',
        password: 'password123',
        role: 'official',
      }),
    /Choose your department/
  );

  const parsed = registerSchema.parse({
    name: 'Ravi Kumar',
    email: 'ravi@example.com',
    password: 'password123',
    role: 'official',
    department: 'roads',
  });
  assert.equal(parsed.role, 'official');
  assert.equal(parsed.department, 'roads');
});

test('public registration rejects admin role', () => {
  assert.throws(() =>
    registerSchema.parse({
      name: 'Admin',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
    })
  );
});
