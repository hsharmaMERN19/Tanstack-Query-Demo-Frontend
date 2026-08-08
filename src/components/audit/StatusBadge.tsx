import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: 'Success' | 'Warning' | 'Error';
  size?: 'sm' | 'default';
}

export const StatusBadge = ({ status, size = 'default' }: StatusBadgeProps) => {
  const configs = {
    Success: {
      icon: CheckCircle,
      emoji: '✅',
      variant: 'default' as const,
      className: 'bg-[hsl(var(--success-muted))] text-[hsl(var(--success-muted-foreground))] hover:bg-[hsl(var(--success-muted))] border-0'
    },
    Warning: {
      icon: AlertTriangle,
      emoji: '⚠️',
      variant: 'secondary' as const,
      className: 'bg-[hsl(var(--warning-muted))] text-[hsl(var(--warning-muted-foreground))] hover:bg-[hsl(var(--warning-muted))] border-0'
    },
    Error: {
      icon: XCircle,
      emoji: '❌',
      variant: 'destructive' as const,
      className: 'bg-[hsl(var(--error-muted))] text-[hsl(var(--error-muted-foreground))] hover:bg-[hsl(var(--error-muted))] border-0'
    }
  };

  const config = configs[status];
  const Icon = config.icon;
  const iconSize = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4';

  return (
    <Badge 
      variant={config.variant} 
      className={`${config.className} gap-1.5 font-medium`}
    >
      <Icon className={iconSize} />
      <span>{status}</span>
    </Badge>
  );
};