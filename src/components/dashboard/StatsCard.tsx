import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  status?: 'success' | 'warning' | 'error' | 'info';
}

export const StatsCard = ({ 
  title, 
  value, 
  description, 
  icon: Icon, 
  trend,
  status = 'info'
}: StatsCardProps) => {
  return (
    <div className="group relative overflow-hidden rounded-lg border border-border bg-card transition-all duration-300" style={{ borderLeftColor: 'hsl(var(--border-accent))' }}>
      {/* Golden left border accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: 'hsl(var(--border-accent))' }} />

      <div className="relative p-3 xs:p-4 sm:p-5 md:p-6">
        <div className="flex items-start justify-between gap-2 xs:gap-3 sm:gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-[10px] xs:text-xs sm:text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1.5 xs:mb-2 sm:mb-2.5 md:mb-3 truncate">
              {title}
            </p>
            
            <div className="flex flex-col gap-1.5 xs:gap-2">
              <h3 className={`text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-medium leading-none break-words ${
                status === 'success' ? 'text-success' :
                status === 'warning' ? 'text-warning' :
                status === 'error' ? 'text-error' :
                'text-foreground'
              }`}>
                {value}
              </h3>
              
              {trend && (
                <div className={`
                  inline-flex items-center gap-1 xs:gap-1.5 text-[10px] xs:text-xs font-medium self-start
                  ${trend.isPositive ? 'text-success' : 'text-error'}
                `}>
                  <span>{trend.isPositive ? '↗' : '↘'}</span>
                  {trend.isPositive ? '+' : ''}{trend.value}%
                </div>
              )}
            </div>
            
            {description && (
              <p className="text-xs xs:text-sm sm:text-sm text-muted-foreground mt-2 xs:mt-2.5 sm:mt-3 line-clamp-2">
                {description}
              </p>
            )}
          </div>
          
          <div className="flex items-center justify-center w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 rounded-lg bg-muted/50">
            <Icon className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5 text-muted-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
};