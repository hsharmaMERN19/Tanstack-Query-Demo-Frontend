import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LayoutDashboard, Building2, Users, FileText, Upload, Shield, User, LogOut, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/reducers';
import { actions } from '@/store/actions';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

const getAllNavItems = () => [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Users', path: '/users', icon: Users, allowedRoles: ['PRACTICE ADMIN'] },
  { label: 'Practices', path: '/practices', icon: Building2, allowedRoles: ['SUPER ADMIN', 'AH ADMIN'] },
  { label: 'Admin Management', path: '/admins', icon: Users, allowedRoles: ['SUPER ADMIN', 'AH ADMIN'] },
  { label: 'Eligibility', path: '/eligibility', icon: Shield },
  { label: 'Batch Processing', path: '/batch-processing', icon: Upload },
  { label: 'Audit Logs', path: '/audit-logs', icon: FileText, allowedRoles: ['SUPER ADMIN', 'AH ADMIN', 'AH ASSOCIATE', 'PRACTICE ADMIN'] },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state);

  const navItems = getAllNavItems().filter(item =>
    !item.allowedRoles || !user?.role || item.allowedRoles.includes(user.role)
  );

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleSignOut = () => {
    dispatch(actions.logout());
    setOpen(false);
    navigate('/');
  };

  const handleNavClick = (path: string) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden h-9 w-9 p-0">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[280px] p-0">
        <div className="flex flex-col h-full">
          {/* Header */}
          <SheetHeader className="p-6 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-medium">
                <User className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <SheetTitle className="text-left text-base truncate">
                  {user?.name || 'User'}
                </SheetTitle>
                <p className="text-xs text-muted-foreground truncate">
                  {user?.role || 'Role'}
                </p>
              </div>
            </div>
          </SheetHeader>

          <Separator />

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto py-4 px-3">
            <div className="space-y-1">
              {navItems.map(item => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                      ${active
                        ? 'text-primary bg-primary/10'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                  </button>
                );
              })}

              {/* Practice Dropdown for Mobile */}
              {['SUPER ADMIN', 'AH ADMIN', 'AH ASSOCIATE', 'PRACTICE ADMIN'].includes(user?.role) && (
                <Collapsible open={practiceOpen} onOpenChange={setPracticeOpen}>
                  <CollapsibleTrigger asChild>
                    <button
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                    >
                      <Building2 className="w-4 h-4 flex-shrink-0" />
                      <span className="flex-1 text-left">Practice</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${practiceOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-1 ml-7 space-y-1">
                    {user?.role !== 'PRACTICE ADMIN' && (
                      <button
                        onClick={() => handleNavClick('/payer-management')}
                        className="w-full text-left px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                      >
                        Payer Management
                      </button>
                    )}
                    {user?.role === 'PRACTICE ADMIN' && (
                      <button
                        onClick={() => handleNavClick('/practice/provider-management')}
                        className="w-full text-left px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                      >
                        Provider Management
                      </button>
                    )}
                  </CollapsibleContent>
                </Collapsible>
              )}
            </div>
          </nav>

          <Separator />

          {/* Footer Actions */}
          <div className="p-4 space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start gap-3"
              onClick={() => {
                navigate('/profile');
                setOpen(false);
              }}
            >
              <User className="w-4 h-4" />
              Profile
            </Button>
            <Button
              variant="destructive"
              className="w-full justify-start gap-3"
              onClick={handleSignOut}
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
