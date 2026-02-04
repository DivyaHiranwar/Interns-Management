import { Button } from '@/components/ui/button';
import { Bell, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface HeaderProps {
    sidebarExpanded: boolean;
}

export function Header({ sidebarExpanded }: HeaderProps) {
    const [isDarkMode, setIsDarkMode] = useState(false);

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
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                </Button>
            </div>
        </header>
    );
}
