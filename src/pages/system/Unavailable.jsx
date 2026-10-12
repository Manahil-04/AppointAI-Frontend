import { Clock } from 'lucide-react';
import { Button, EmptyState, Panel } from '../../ui';

export default function Unavailable({ feature = 'This feature' }) {
  return (
    <Panel>
      <EmptyState
        icon={Clock}
        title={`${feature} isn't available yet`}
        description="Bookings made by your agents show up as call outcomes for now. A dedicated view is on the way."
        action={
          <>
            <Button to="/calls">View calls</Button>
            <Button variant="primary" to="/overview">
              Back to overview
            </Button>
          </>
        }
      />
    </Panel>
  );
}
