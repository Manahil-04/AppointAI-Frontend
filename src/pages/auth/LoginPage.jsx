import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { login } from '../../redux/actions/userAction';
import { resetResources } from '../../api/store';
import { AuthLayout } from './AuthLayout';
import { Button, Field, Input, PasswordInput } from '../../ui';

const EMAIL = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const change = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (error) setError(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!EMAIL.test(form.email)) return setError('Please enter a valid email address.');
    if (!form.password) return setError('Please enter your password.');
    setLoading(true);
    setError(null);
    try {
      await dispatch(login({ email: form.email, password: form.password }));
      resetResources();
      navigate('/overview');
    } catch (err) {
      const msg = err.message || 'Invalid credentials, please try again.';
      setError(msg);
      toast.error(msg);
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in"
      subtitle="Welcome back. Sign in to manage your agents and calls."
      footer={
        <>
          New here?{' '}
          <Link to="/signup" className="font-medium text-ink underline decoration-line-strong underline-offset-[3px] hover:decoration-accent">
            Create an account
          </Link>
        </>
      }
    >
      <form className="space-y-4" onSubmit={submit} noValidate>
        <Field label="Email">
          {({ id }) => <Input id={id} name="email" type="email" size="lg" className="h-10" autoComplete="email" autoFocus value={form.email} onChange={change} aria-invalid={!!error} />}
        </Field>
        <Field label="Password">
          {({ id }) => <PasswordInput id={id} name="password" className="h-10" autoComplete="current-password" value={form.password} onChange={change} aria-invalid={!!error} />}
        </Field>
        {error && (
          <p role="alert" className="rounded-md border border-bad/20 bg-bad/[0.06] px-3 py-2 text-sm text-bad">
            {error}
          </p>
        )}
        <Button type="submit" variant="primary" size="lg" className="w-full" loading={loading}>
          Sign in
        </Button>
      </form>
    </AuthLayout>
  );
}
