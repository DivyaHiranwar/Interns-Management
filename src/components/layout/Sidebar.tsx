import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/useAuth';
import {
    LayoutDashboard,
    Users,
    MessageSquare,
    FileText,
    DollarSign,
    CreditCard,
    Calendar,
    Settings,
    UserCog,
    LogOut,
    User,
} from 'lucide-react';
import type { UserRole } from '@/types';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface NavItem {
    title: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    roles: UserRole[];
}

const navItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
        roles: ['INTERN', 'HR', 'MANAGER', 'FINANCE', 'ADMIN'],
    },
    {
        title: 'Interns',
        href: '/interns',
        icon: Users,
        roles: ['HR', 'MANAGER', 'ADMIN'],
    },
    {
        title: 'Requests',
        href: '/requests',
        icon: FileText,
        roles: ['INTERN', 'HR', 'MANAGER', 'ADMIN'],
    },
    {
        title: 'Discussions',
        href: '/discussions',
        icon: MessageSquare,
        roles: ['INTERN', 'HR', 'MANAGER', 'ADMIN'],
    },
    {
        title: 'Stipends',
        href: '/stipends',
        icon: DollarSign,
        roles: ['HR', 'ADMIN'],
    },
    {
        title: 'Payroll',
        href: '/payroll',
        icon: CreditCard,
        roles: ['INTERN', 'HR', 'FINANCE', 'ADMIN'],
    },
    {
        title: 'Attendance',
        href: '/attendance',
        icon: Calendar,
        roles: ['INTERN', 'HR', 'MANAGER', 'ADMIN'],
    },
    {
        title: 'Accounts',
        href: '/accounts',
        icon: UserCog,
        roles: ['ADMIN'],
    },
    {
        title: 'Settings',
        href: '/settings',
        icon: Settings,
        roles: ['ADMIN'],
    },
];

interface SidebarProps {
    isExpanded: boolean;
    onExpandedChange: (expanded: boolean) => void;
}

export function Sidebar({ isExpanded, onExpandedChange }: SidebarProps) {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const filteredNavItems = navItems.filter(
        item => user && item.roles.includes(user.role)
    );

    // Determine attendance route based on role
    const getAttendanceRoute = () => {
        if (user?.role === 'INTERN') {
            return '/attendance';
        }
        return '/attendance/overview';
    };

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const getRoleBadgeVariant = (role: string) => {
        switch (role) {
            case 'ADMIN':
                return 'destructive';
            case 'HR':
                return 'default';
            case 'MANAGER':
                return 'secondary';
            case 'FINANCE':
                return 'warning';
            default:
                return 'outline';
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside
            className={cn(
                'fixed left-0 top-0 z-40 h-screen border-r bg-background transition-all duration-300 ease-out flex flex-col',
                isExpanded ? 'w-64 shadow-xl' : 'w-16 shadow-md'
            )}
            onMouseEnter={() => onExpandedChange(true)}
            onMouseLeave={() => {
                // Don't collapse if dropdown is open
                if (!isDropdownOpen) {
                    onExpandedChange(false);
                }
            }}
        >
            {/* Logo */}
            <div className="flex h-16 items-center border-b px-4">
                <Link to="/dashboard" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shrink-0">
                        <Users className="h-5 w-5" />
                    </div>
                    <span
                        className={cn(
                            "font-semibold text-lg whitespace-nowrap overflow-hidden transition-all duration-300 ease-out",
                            isExpanded ? 'opacity-100 w-auto ml-0' : 'opacity-0 w-0 -ml-2'
                        )}
                    >
                        Intern.AgentMocha
                    </span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col gap-1 p-2 flex-1">
                {filteredNavItems.map((item) => {
                    // Use custom route for attendance based on role
                    const itemHref = item.title === 'Attendance' ? getAttendanceRoute() : item.href;
                    const isActive = location.pathname === itemHref || location.pathname.startsWith(itemHref + '/');
                    return (
                        <Link
                            key={item.href}
                            to={itemHref}
                            className={cn(
                                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                                isActive
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                                !isExpanded && 'justify-center px-2'
                            )}
                            title={!isExpanded ? item.title : undefined}
                        >
                            <item.icon className="h-5 w-5 shrink-0" />
                            <span
                                className={cn(
                                    "whitespace-nowrap overflow-hidden transition-all duration-300 ease-out",
                                    isExpanded ? 'opacity-100 w-auto ml-0' : 'opacity-0 w-0 -ml-2'
                                )}
                            >
                                {item.title}
                            </span>
                        </Link>
                    );
                })}
            </nav>

            {/* User Profile Section at Bottom */}
            <div className="border-t p-2">
                <DropdownMenu
                    open={isDropdownOpen}
                    onOpenChange={(open) => {
                        setIsDropdownOpen(open);
                        // When dropdown closes and mouse is outside sidebar, collapse it
                        if (!open) {
                            // Small delay to check if mouse is still over sidebar
                            setTimeout(() => {
                                const sidebar = document.querySelector('aside');
                                if (sidebar && !sidebar.matches(':hover')) {
                                    onExpandedChange(false);
                                }
                            }, 100);
                        }
                    }}
                >
                    <DropdownMenuTrigger asChild>
                        <button
                            className={cn(
                                "w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-accent",
                                !isExpanded && "justify-center px-2"
                            )}
                        >
                            <Avatar className="h-8 w-8 shrink-0">
                                <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                                    {user ? getInitials(user.name) : 'U'}
                                </AvatarFallback>
                            </Avatar>
                            <div
                                className={cn(
                                    "flex flex-col items-start overflow-hidden transition-all duration-300 ease-out",
                                    isExpanded ? 'opacity-100 w-auto' : 'opacity-0 w-0'
                                )}
                            >
                                <span className="text-sm font-medium truncate max-w-[140px]">
                                    {user?.name}
                                </span>
                                <Badge
                                    variant={getRoleBadgeVariant(user?.role || '')}
                                    className="text-[10px] py-0"
                                >
                                    {user?.role}
                                </Badge>
                            </div>
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        align="end"
                        side="right"
                        className="w-48 mb-2"
                    >
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => navigate('/profile')}>
                            <User className="mr-2 h-4 w-4" />
                            Profile
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                            <LogOut className="mr-2 h-4 w-4" />
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </aside>
    );
}
