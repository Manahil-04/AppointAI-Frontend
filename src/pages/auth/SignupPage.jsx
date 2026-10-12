import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { signup } from '../../redux/actions/userAction';
import { resetResources } from '../../api/store';
import { AuthLayout } from './AuthLayout';
import { Button, Field, Input, PasswordInput } from '../../ui';

const EMAIL = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default function SignupPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const change = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((x) => ({ ...x, [e.target.name]: undefined, form: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!EMAIL.test(form.email)) errs.email = 'Please enter a valid email address.';
    if (form.password.length < 8) errs.password = 'Use at least 8 characters.';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match.';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    try {
      await dispatch(signup({ name: form.name, email: form.email, password: form.password }));
      resetResources();
      toast.success('Account created');
      navigate('/overview');
    } catch (err) {
      const msg = err?.message || 'Signup failed, please try again.';
      setErrors({ form: msg });
      toast.error(msg);
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Set up your first voice agent in minutes."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-ink underline decoration-line-strong underline-offset-[3px] hover:decoration-accent">
            Sign in
          </Link>
        </>
      }
    >
      <form className="space-y-4" onSubmit={submit} noValidate>
        <Field label="Full name">
          {({ id }) => <Input id={id} name="name" className="h-10" autoComplete="name" autoFocus value={form.name} onChange={change} />}
        </Field>
        <Field label="Work email" error={errors.email}>
          {({ id, invalid }) => <Input id={id} name="email" type="email" className="h-10" autoComplete="email" value={form.email} onChange={change} aria-invalid={invalid} />}
        </Field>
        <Field label="Password" error={errors.password} hint="At least 8 characters.">
          {({ id, invalid }) => <PasswordInput id={id} name="password" className="h-10" autoComplete="new-password" value={form.password} onChange={change} aria-invalid={invalid} />}
        </Field>
        <Field label="Confirm password" error={errors.confirmPassword}>
          {({ id, invalid }) => <PasswordInput id={id} name="confirmPassword" className="h-10" autoComplete="new-password" value={form.confirmPassword} onChange={change} aria-invalid={invalid} />}
        </Field>
        {errors.form && (
          <p role="alert" className="rounded-md border border-bad/20 bg-bad/[0.06] px-3 py-2 text-sm text-bad">
            {errors.form}
          </p>
        )}
        <Button type="submit" variant="primary" size="lg" className="w-full" loading={loading}>
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
}
