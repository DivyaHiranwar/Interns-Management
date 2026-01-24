import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function MainLayout() {
    const [sidebarExpanded, setSidebarExpanded] = useState(false);

    return (
        <div className="min-h-screen bg-background">
            <Sidebar
                isExpanded={sidebarExpanded}
                onExpandedChange={setSidebarExpanded}
            />
            <Header sidebarExpanded={sidebarExpanded} />
            <main className={cn(
                "pt-16 transition-all duration-300",
                sidebarExpanded ? "ml-64" : "ml-16"
            )}>
                <div className="p-6">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
