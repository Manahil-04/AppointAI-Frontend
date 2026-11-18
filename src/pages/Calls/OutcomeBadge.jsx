import { OUTCOMES, outcomeOf } from '../../lib/calls';
import { Badge } from '../../ui';

export function OutcomeBadge({ call }) {
  const o = OUTCOMES[outcomeOf(call)];
  return (
    <Badge tone={o.tone} dot>
      {o.label}
    </Badge>
  );
}
