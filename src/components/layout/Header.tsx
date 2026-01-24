import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Bell, Moon, Sun, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { getInternsEndingSoon } from '@/lib/mockData';
import { ExpiringInternBadge } from '../ExpiringInternBadge';
import { cn } from '@/lib/utils';

interface HeaderProps {
    sidebarExpanded: boolean;
}

export function Header({ sidebarExpanded }: HeaderProps) {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isDarkMode, setIsDarkMode] = useState(false);

    // Get expiring interns for HR and Manager
    const expiringInterns = (user?.role === 'HR' || user?.role === 'MANAGER')
        ? getInternsEndingSoon()
        : [];

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
        document.documentElement.classList.toggle('dark');
    };

    return (
        <header className={cn(
            "fixed top-0 right-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6 transition-all duration-300",
            sidebarExpanded ? "left-64" : "left-16"
        )}>
            {/* Page Title - Will be dynamic */}
            <div>
                <h1 className="text-lg font-semibold">Dashboard</h1>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">
                {/* Dark Mode Toggle */}
                <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
                    {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>

                {/* Notifications */}
                {(user?.role === 'HR' || user?.role === 'MANAGER') && expiringInterns.length > 0 ? (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="relative">
                                <Bell className="h-5 w-5" />
                                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                                    {expiringInterns.length}
                                </span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-80">
                            <DropdownMenuLabel className="flex items-center gap-2">
                                <AlertTriangle className="h-4 w-4 text-orange-500" />
                                Internships Ending Soon
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <div className="max-h-96 overflow-y-auto">
                                {expiringInterns.map((intern) => (
                                    <DropdownMenuItem
                                        key={intern.id}
                                        onClick={() => navigate('/interns')}
                                        className="flex items-center justify-between py-3 cursor-pointer"
                                    >
                                        <div className="flex-1">
                                            <p className="font-medium text-sm">{intern.name}</p>
                                            <p className="text-xs text-muted-foreground">{intern.department}</p>
                                        </div>
                                        <ExpiringInternBadge endDate={intern.endDate} size="sm" />
                                    </DropdownMenuItem>
                                ))}
                            </div>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => navigate('/interns')} className="text-primary font-medium">
                                View All Interns →
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                ) : (
                    <Button variant="ghost" size="icon" className="relative">
                        <Bell className="h-5 w-5" />
                    </Button>
                )}
            </div>
        </header>
    );
}
