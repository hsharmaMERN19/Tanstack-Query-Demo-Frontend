import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '@/store/reducers';

import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, ArrowLeft, Home } from 'lucide-react';

const AccessDenied = () => {
  const { user } = useSelector((state: RootState) => state);
  const navigate = useNavigate();

  return (
    <PageContainer title="Access Denied">
        <div className="flex items-center justify-center min-h-[60vh]">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Shield className="w-16 h-16 text-warning" />
              </div>
              <CardTitle className="text-2xl font-heading text-foreground">
                Access Denied
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                You don't have permission to access this resource.
              </p>
              
              {user && (
                <div className="bg-muted rounded-lg p-4 text-left">
                  <p className="text-sm">
                    <span className="font-medium text-foreground">Your Role:</span>{' '}
                    <span className="text-muted-foreground">{user.role}</span>
                  </p>
                  <p className="text-sm mt-1">
                    <span className="font-medium text-foreground">Required Roles:</span>{' '}
                    <span className="text-muted-foreground">
                      SUPER ADMIN, AH ADMIN, or AH ASSOCIATE
                    </span>
                  </p>
                </div>
              )}
              
              <div className="flex gap-2 pt-4">
                <Button
                  onClick={() => navigate(-1)}
                  variant="outline"
                  className="flex-1"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Go Back
                </Button>
                <Button
                  onClick={() => navigate('/')}
                  className="flex-1"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </PageContainer>
  );
};

export default AccessDenied;