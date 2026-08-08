import { useToast } from "@/hooks/use-toast";
import { CheckCircle, AlertTriangle, XCircle, Info, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface CustomToastProps {
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  duration?: number;
}

export const useCustomToast = () => {
  const { toast } = useToast();

  const showToast = ({ type, message, action, duration = 5000 }: CustomToastProps) => {
    const icons = {
      success: <CheckCircle className="w-5 h-5" />,
      warning: <AlertTriangle className="w-5 h-5" />,
      error: <XCircle className="w-5 h-5" />,
      info: <Info className="w-5 h-5" />
    };

    const colors = {
      success: 'text-success',
      warning: 'text-warning',
      error: 'text-error',
      info: 'text-info'
    };

    toast({
      duration: type === 'error' ? 15000 : duration,
      className: `${type === 'error' ? 'border-error bg-error-muted' : 
                  type === 'warning' ? 'border-warning bg-warning-muted' :
                  type === 'success' ? 'border-success bg-success-muted' :
                  'border-info bg-info-muted'} animate-fade-in`,
      description: (
        <div className="flex items-start gap-3 w-full">
          <div className={`${colors[type]} mt-0.5`}>
            {icons[type]}
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium leading-relaxed">
              {message}
            </p>
          </div>
          
          {action && (
            <Button
              onClick={action.onClick}
              variant="outline"
              size="sm"
              className="ml-2 shrink-0"
            >
              {action.label}
            </Button>
          )}
        </div>
      ),
    });
  };

  return { showToast };
};