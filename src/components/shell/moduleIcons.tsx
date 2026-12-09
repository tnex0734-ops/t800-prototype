import {
  BarChart3,
  Briefcase,
  ClipboardList,
  Megaphone,
  MessageSquare,
  SlidersHorizontal,
  Users,
  UsersRound,
} from 'lucide-react';
import type { ModuleId } from '../../types/t800';

export function ModuleIcon({ id, size = 18 }: { id: ModuleId; size?: number }) {
  const props = { size, strokeWidth: 1.9, 'aria-hidden': true as const };

  switch (id) {
    case 'sell':
      return <Briefcase {...props} />;
    case 'chats':
      return <MessageSquare {...props} />;
    case 'orders':
      return <ClipboardList {...props} />;
    case 'customers':
      return <Users {...props} />;
    case 'marketing':
      return <Megaphone {...props} />;
    case 'reports':
      return <BarChart3 {...props} />;
    case 'team':
      return <UsersRound {...props} />;
    case 'setup':
      return <SlidersHorizontal {...props} />;
  }
}
