import { useState } from 'react';
import { useLocation, NavLink, useNavigate } from 'react-router-dom';
import { Settings, User, Search, LayoutDashboard, Building2, Users, FileText, Upload, Shield, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MobileNav } from './MobileNav';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/reducers';
import { actions } from '@/store/actions';
import abstraktLogo from '@/assets/abstrakt-logo.png';

const getAllNavItems = () => [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Users', path: '/users', icon: Users, allowedRoles: ['PRACTICE ADMIN'] },
    { label: 'Practices', path: '/practices', icon: Building2, allowedRoles: ['SUPER ADMIN', 'AH ADMIN'] },
    { label: 'Admin Management', path: '/admins', icon: Users, allowedRoles: ['SUPER ADMIN', 'AH ADMIN'] },
    { label: 'Eligibility', path: '/eligibility', icon: Shield },
    { label: 'Batch Processing', path: '/batch-processing', icon: Upload },
    { label: 'Audit Logs', path: '/audit-logs', icon: FileText, allowedRoles: ['SUPER ADMIN', 'AH ADMIN', 'AH ASSOCIATE', 'PRACTICE ADMIN'] },
];

export function Header() {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state: RootState) => state);

    const navItems = getAllNavItems().filter(item =>
        !item.allowedRoles || !user?.role || item.allowedRoles.includes(user.role)
    );

    const isActive = (path: string) => {
        if (path === '/') {
            return location.pathname === '/';
        }
        return location.pathname.startsWith(path);
    };

    const handleSignOut = () => {
        dispatch(actions.logout());
        navigate('/');
    };

    return (
        <header className="sticky top-0 z-50 w-full">
            {/* Top actions bar */}
            <div className="bg-background border-b border-border">
                <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-5 md:px-6">
                    <div className="flex items-center justify-between h-10 xs:h-11 sm:h-12">
                        {/* Mobile Menu + Logo */}
                        <div className="flex items-center gap-2 xs:gap-3 flex-shrink-0">
                            <MobileNav />
                            <img src={abstraktLogo} alt="Abstrakt Health Logo" className="h-6 xs:h-7 sm:h-8 w-auto" />
                        </div>

                        {/* Search Bar - Desktop */}
                        <div className="hidden lg:block max-w-md flex-1 mx-4">
                            <div className="relative max-w-sm mx-auto">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                                <Input placeholder="Search practices, users..." className="pl-10 bg-muted/50 border-muted-foreground/20 w-full" />
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-1.5 xs:gap-2">
                            {/* Search Button (Mobile) */}
                            <Button variant="ghost" size="sm" className="lg:hidden h-8 w-8 xs:h-9 xs:w-9 p-0">
                                <Search className="h-3.5 w-3.5 xs:h-4 xs:w-4" />
                            </Button>

                            {/* Settings - Only for PRACTICE ADMIN */}
                            {user?.role === 'PRACTICE ADMIN' && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 xs:h-9 xs:w-9 p-0"
                                    onClick={() => navigate('/settings')}
                                >
                                    <Settings className="h-3.5 w-3.5 xs:h-4 xs:w-4" />
                                </Button>
                            )}

                            {/* User Profile */}
                            <Button
                                variant="ghost"
                                size="sm"
                                className="gap-1.5 xs:gap-2 h-8 xs:h-9 px-1.5 xs:px-2"
                                onClick={() => navigate('/profile')}
                            >
                                <div className="w-5 h-5 xs:w-6 xs:h-6 bg-secondary rounded-full flex items-center justify-center">
                                    <User className="w-3 h-3 xs:w-4 xs:h-4" />
                                </div>
                                <span className="hidden md:inline text-xs xs:text-sm">{user?.name || 'Admin'}</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation Bar - Desktop Only */}
            <nav className="border-b border-border bg-background hidden md:block">
                <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-5 md:px-6">
                    <div className="flex items-center justify-center overflow-x-auto scrollbar-hide space-x-2 sm:space-x-3 md:space-x-4 lg:space-x-6 xl:space-x-8 h-12 sm:h-13 md:h-14">
                        {navItems.map(item => {
                            const Icon = item.icon;
                            const active = isActive(item.path);
                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={({ isActive }) => `
                                        flex-shrink-0 flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 md:px-3 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap
                                        ${isActive || active
                                            ? 'text-primary bg-primary/10 border-b-2 border-primary'
                                            : 'text-muted-foreground hover:text-primary hover:bg-accent/50'
                                        }
                                    `}
                                >
                                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    <span>{item.label}</span>
                                </NavLink>
                            );
                        })}

                        {/* Practice Dropdown */}
                        {['SUPER ADMIN', 'AH ADMIN', 'AH ASSOCIATE', 'PRACTICE ADMIN'].includes(user?.role) && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        className="flex-shrink-0 flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 md:px-3 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-all duration-200 text-muted-foreground hover:text-primary hover:bg-accent/50 whitespace-nowrap"
                                    >
                                        <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                        <span>Practice</span>
                                        <ChevronDown className="w-3 h-3" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="center" className="w-44 sm:w-48">
                                    {
                                        user?.role !== 'PRACTICE ADMIN' &&
                                        <DropdownMenuItem onClick={() => navigate('/payer-management')} className="text-xs sm:text-sm">
                                            Payer Management
                                        </DropdownMenuItem>
                                    }
                                    {
                                        user?.role === 'PRACTICE ADMIN' &&
                                        <DropdownMenuItem onClick={() => navigate('/practice/provider-management')} className="text-xs sm:text-sm">
                                            Provider Management
                                        </DropdownMenuItem>
                                    }
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
};