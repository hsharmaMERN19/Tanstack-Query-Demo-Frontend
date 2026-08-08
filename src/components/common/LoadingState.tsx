import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
}

export const LoadingState = ({ 
  message = "Loading...", 
  size = 'md',
  fullScreen = false 
}: LoadingStateProps) => {
  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  const content = (
    <div className="flex flex-col items-center justify-center gap-3">
      <Loader2 className={`${iconSizes[size]} animate-spin text-primary`} />
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-8">
      {content}
    </div>
  );
};

export const TableLoadingSkeleton = ({ rows = 5 }: { rows?: number }) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex gap-4 p-4">
          <div className="loading-skeleton w-12 h-12 rounded-lg" />
          <div className="flex-1 space-y-2">
            <div className="loading-skeleton h-4 rounded w-3/4" />
            <div className="loading-skeleton h-3 rounded w-1/2" />
          </div>
          <div className="loading-skeleton w-20 h-8 rounded" />
        </div>
      ))}
    </div>
  );
};