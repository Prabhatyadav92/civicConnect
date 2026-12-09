import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useMeta } from '../lib/meta.js';
import AuthShell, {
  ArrowIcon,
  BuildingIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  MailIcon,
  UserIcon,
  inputClass,
  leadIconClass,
  primaryButtonClass,
} from '../components/AuthShell.jsx';

const REMEMBER_KEY = 'cc_remembered_email';

// localStorage can be blocked (private mode, strict settings), so never let it crash the page.
const readSaved = () => {
  try {
    return localStorage.getItem(REMEMBER_KEY) || '';
  } catch {
    return '';
  }
};
const writeSaved = (email) => {
  try {
    if (email) localStorage.setItem(REMEMBER_KEY, email);
    else localStorage.removeItem(REMEMBER_KEY);
  } catch {
    /* ignore */
  }
};

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { login, register } = useAuth();
  const { meta, metaError } = useMeta();
  const navigate = useNavigate();
  const location = useLocation();
  const notice = location.state?.notice || '';

  const [saved] = useState(readSaved);
  const [form, setForm] = useState({
    name: '',
    email: isRegister ? '' : saved,
    password: '',
    role: 'citizen',
    department: '',
  });
  const [remember, setRemember] = useState(Boolean(saved));
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Sync remembered email when toggling back to Login if email is empty.
  useEffect(() => {
    setError('');
    if (!isRegister && !form.email && saved) {
      setForm((f) => ({ ...f, email: saved }));
    }
  }, [isRegister]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function switchMode(nextMode) {
    if (nextMode === mode) return;
    setError('');
    navigate(nextMode === 'register' ? '/register' : '/login', { replace: true });
  }

  function selectRole(role) {
    setError('');
    setForm((f) => ({
      ...f,
      role,
      department: role === 'official' ? f.department : '',
    }));
  }

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (isRegister && form.role === 'official' && !form.department) {
      setError('Choose the department you belong to');
      return;
    }

    setBusy(true);
    try {
      const user = isRegister
        ? await register({
            name: form.name,
            email: form.email,
            password: form.password,
            role: form.role,
            ...(form.role === 'official' ? { department: form.department } : {}),
          })
        : await login({ email: form.email, password: form.password });
      if (!isRegister) writeSaved(remember ? form.email.trim() : '');
      navigate(user.role === 'citizen' ? '/reports' : '/dashboard', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const departments = meta?.departments || [];

  return (
    <AuthShell>
      {/* Mode toggle: Login vs Create account */}
      <div
        role="tablist"
        aria-label="Authentication mode"
        className="grid grid-cols-2 rounded-xl bg-slate-100 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={!isRegister}
          onClick={() => switchMode('login')}
          className={`rounded-lg py-2.5 text-sm font-bold transition ${
            !isRegister
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Login
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isRegister}
          onClick={() => switchMode('register')}
          className={`rounded-lg py-2.5 text-sm font-bold transition ${
            isRegister
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Create account
        </button>
      </div>

      <form onSubmit={submit} className="mt-6" noValidate>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {isRegister ? 'Create your account' : 'Welcome back!'}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {isRegister
            ? 'Join as a citizen or department official.'
            : 'Sign in to go to your dashboard.'}
        </p>

        {notice && !isRegister && (
          <p role="status" className="mt-4 rounded-lg bg-green-50 px-3 py-2.5 text-sm font-medium text-green-800">
            {notice}
          </p>
        )}

        {isRegister && (
          <div className="mt-5">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
              Account type
            </span>
            <div
              role="radiogroup"
              aria-label="Account type"
              className="grid grid-cols-2 gap-2"
            >
              {[
                { id: 'citizen', title: 'Citizen', sub: 'Report & track issues' },
                { id: 'official', title: 'Official', sub: 'Manage dept. queue' },
              ].map((opt) => {
                const active = form.role === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => selectRole(opt.id)}
                    className={`rounded-lg border px-3 py-2.5 text-left transition ${
                      active
                        ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <p className={`text-sm font-bold ${active ? 'text-blue-700' : 'text-slate-800'}`}>
                      {opt.title}
                    </p>
                    <p className="text-xs text-slate-500">{opt.sub}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-5 space-y-3.5">
          {isRegister && (
            <div className="relative">
              <label htmlFor="name" className="sr-only">Full name</label>
              <UserIcon className={leadIconClass} />
              <input
                id="name"
                className={inputClass}
                placeholder="Full name"
                value={form.name}
                onChange={set('name')}
                autoComplete="name"
                required
              />
            </div>
          )}

          {isRegister && form.role === 'official' && (
            <div>
              <div className="relative">
                <label htmlFor="department" className="sr-only">Department</label>
                <BuildingIcon className={leadIconClass} />
                <select
                  id="department"
                  value={form.department}
                  onChange={set('department')}
                  required
                  className={inputClass}
                >
                  <option value="">
                    {departments.length ? 'Select your department' : 'Loading departments…'}
                  </option>
                  {departments.map((d) => (
                    <option key={d._id} value={d._id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>
              {metaError && (
                <p className="mt-1 text-xs text-red-600">{metaError}</p>
              )}
            </div>
          )}

          <div className="relative">
            <label htmlFor="email" className="sr-only">Email address</label>
            <MailIcon className={leadIconClass} />
            <input
              id="email"
              type="email"
              className={inputClass}
              placeholder="Email address"
              value={form.email}
              onChange={set('email')}
              autoComplete="email"
              required
            />
          </div>

          <div className="relative">
            <label htmlFor="password" className="sr-only">Password</label>
            <LockIcon className={leadIconClass} />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              className={`${inputClass} pr-12`}
              placeholder="Password"
              value={form.password}
              onChange={set('password')}
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-blue-700"
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
          {isRegister && <p className="-mt-1 text-xs text-slate-500">Use at least 8 characters.</p>}
        </div>

        {!isRegister && (
          <div className="mt-4 flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center gap-2 text-slate-700">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-blue-600"
              />
              Remember me
            </label>
            <Link to="/forgot-password" className="font-semibold text-blue-700 hover:underline">
              Forgot password?
            </Link>
          </div>
        )}

        {error && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2.5 text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        <button disabled={busy} className={primaryButtonClass}>
          {busy
            ? 'Please wait…'
            : isRegister
            ? form.role === 'official'
              ? 'Create official account'
              : 'Create citizen account'
            : 'Login'}
          {!busy && <ArrowIcon className="h-4 w-4" />}
        </button>
      </form>
    </AuthShell>
  );
}
