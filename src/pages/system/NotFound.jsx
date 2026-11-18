import { Compass } from 'lucide-react';
import { Button, EmptyState } from '../../ui';

export default function NotFound({ standalone }) {
  const body = (
    <EmptyState
      icon={Compass}
      title="This page doesn't exist"
      description="The link may be out of date, or the page has moved."
      action={<Button variant="primary" to={standalone ? '/login' : '/overview'}>{standalone ? 'Go to sign in' : 'Back to overview'}</Button>}
    />
  );
  if (!standalone) return body;
  return <div className="flex min-h-screen items-center justify-center bg-canvas p-4">{body}</div>;
}
