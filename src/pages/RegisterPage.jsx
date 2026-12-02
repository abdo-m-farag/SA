import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function RegisterPage({ accounts, onRegister }) {
  const navigate = useNavigate();
  const emailInputRef = useRef(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [duplicateError, setDuplicateError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setDuplicateError(false);
      setError('Please complete the missing field');
      return;
    }

    const exists = accounts.some(
      (acc) => acc.email.toLowerCase() === trimmedEmail.toLowerCase()
    );

    if (trimmedEmail.toLowerCase() === 'user' || exists) {
      setError('This email is already registered');
      setDuplicateError(true);
      return;
    }

    onRegister({ email: trimmedEmail, password, role: 'customer' });
    navigate('/');
  };

  const handleUseDifferentEmail = () => {
    setEmail('');
    setError('');
    setDuplicateError(false);
    emailInputRef.current?.focus();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-lg font-extrabold text-white">
            IP
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Create Account</h1>
          <p className="mt-1 text-sm text-slate-500">Customer registration</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label
              htmlFor="register-email"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Email
            </label>
            <input
              ref={emailInputRef}
              id="register-email"
              type="text"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) {
                  setError('');
                  setDuplicateError(false);
                }
              }}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
            />
          </div>

          <div>
            <label
              htmlFor="register-password"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="register-password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) {
                  setError('');
                  setDuplicateError(false);
                }
              }}
              placeholder="Create a password"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <p className="font-medium">{error}</p>
              {duplicateError && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                  >
                    Log in
                  </button>
                  <button
                    type="button"
                    onClick={handleUseDifferentEmail}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    Use a different email
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
          >
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/" className="font-semibold text-orange-600 hover:text-orange-700">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
