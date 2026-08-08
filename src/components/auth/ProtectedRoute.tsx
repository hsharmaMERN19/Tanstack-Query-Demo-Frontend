import { ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { RootState } from '@/store/reducers';
import { useCustomToast } from '@/components/ui/custom-toast';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: string[];
  redirectTo?: string;
}

const ProtectedRoute = ({ 
  children, 
  allowedRoles, 
  redirectTo = '/access-denied' 
}: ProtectedRouteProps) => {
  const { user } = useSelector((state: RootState) => state);
  const { showToast } = useCustomToast();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    showToast({
      type: 'warning',
      message: `Access denied. This feature is only available to ${allowedRoles.join(', ')} roles.`
    });
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;