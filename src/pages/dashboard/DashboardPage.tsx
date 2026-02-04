import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Users,
    FileText,
    MessageSquare,
    DollarSign,
    Clock,
    CheckCircle,
    AlertCircle,
} from 'lucide-react';

// Mock data for dashboard
const mockStats = {
    hr: {
        activeEmployees: 24,
        openRequests: 12,
        pendingFollowUps: 5,
        stipendChanges: 3,
    },
    manager: {
        menteeCount: 5,
        pendingDiscussions: 2,
        openMenteeRequests: 3,
        overdueActions: 1,
    },
    finance: {
        pendingPayroll: 24,
        processedThisMonth: 18,
        failedPayments: 2,
        totalAmount: 240000,
    },
    admin: {
        totalUsers: 45,
        activeEmployees: 24,
        openRequests: 12,
        systemHealth: 'Good',
    },
};

const mockRecentActivity = [
    { id: 1, type: 'request', message: 'New leave request from John Doe', time: '5 min ago', status: 'pending' },
    { id: 2, type: 'discussion', message: 'Discussion scheduled with Jane Smith', time: '1 hour ago', status: 'upcoming' },
    { id: 3, type: 'stipend', message: 'Stipend updated for Mike Johnson', time: '2 hours ago', status: 'completed' },
    { id: 4, type: 'payroll', message: 'January payroll processed', time: '1 day ago', status: 'completed' },
];

export function DashboardPage() {
    const { user } = useAuth();
    const role = user?.role || 'HR';

    const getStatsForRole = () => {
        switch (role) {
            case 'HR':
                return [
                    { title: 'Active Employees', value: mockStats.hr.activeEmployees, icon: Users, color: 'text-blue-500' },
                    { title: 'Open Requests', value: mockStats.hr.openRequests, icon: FileText, color: 'text-yellow-500' },
                    { title: 'Pending Follow-ups', value: mockStats.hr.pendingFollowUps, icon: Clock, color: 'text-orange-500' },
                    { title: 'Stipend Changes', value: mockStats.hr.stipendChanges, icon: DollarSign, color: 'text-green-500' },
                ];
            case 'MANAGER':
                return [
                    { title: 'My Mentees', value: mockStats.manager.menteeCount, icon: Users, color: 'text-blue-500' },
                    { title: 'Pending Discussions', value: mockStats.manager.pendingDiscussions, icon: MessageSquare, color: 'text-purple-500' },
                    { title: 'Mentee Requests', value: mockStats.manager.openMenteeRequests, icon: FileText, color: 'text-yellow-500' },
                    { title: 'Overdue Actions', value: mockStats.manager.overdueActions, icon: AlertCircle, color: 'text-red-500' },
                ];
            case 'FINANCE':
                return [
                    { title: 'Pending Payroll', value: mockStats.finance.pendingPayroll, icon: Clock, color: 'text-yellow-500' },
                    { title: 'Processed', value: mockStats.finance.processedThisMonth, icon: CheckCircle, color: 'text-green-500' },
                    { title: 'Failed', value: mockStats.finance.failedPayments, icon: AlertCircle, color: 'text-red-500' },
                    { title: 'Total Amount', value: `₹${(mockStats.finance.totalAmount / 1000).toFixed(0)}K`, icon: DollarSign, color: 'text-blue-500' },
                ];
            case 'ADMIN':
            default:
                return [
                    { title: 'Total Users', value: mockStats.admin.totalUsers, icon: Users, color: 'text-blue-500' },
                    { title: 'Active Employees', value: mockStats.admin.activeEmployees, icon: Users, color: 'text-green-500' },
                    { title: 'Open Requests', value: mockStats.admin.openRequests, icon: FileText, color: 'text-yellow-500' },
                    { title: 'System Health', value: mockStats.admin.systemHealth, icon: CheckCircle, color: 'text-green-500' },
                ];
        }
    };

    const stats = getStatsForRole();

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'pending':
                return <Badge variant="warning">Pending</Badge>;
            case 'completed':
                return <Badge variant="success">Completed</Badge>;
            case 'upcoming':
                return <Badge variant="secondary">Upcoming</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
                <p className="text-muted-foreground">
                    Here's what's happening with your {role.toLowerCase()} dashboard today.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className={`h-5 w-5 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Recent Activity */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>Your latest updates and notifications</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {mockRecentActivity.map((activity) => (
                                <div key={activity.id} className="flex items-start justify-between gap-4 border-b pb-4 last:border-0 last:pb-0">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium">{activity.message}</p>
                                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                                    </div>
                                    {getStatusBadge(activity.status)}
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                        <CardDescription>Common tasks you can perform</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-3">
                            {role === 'HR' && (
                                <>
                                    <QuickActionButton icon={Users} label="Add New Employee" />
                                    <QuickActionButton icon={FileText} label="Review Requests" />
                                    <QuickActionButton icon={DollarSign} label="Update Stipends" />
                                </>
                            )}
                            {role === 'MANAGER' && (
                                <>
                                    <QuickActionButton icon={MessageSquare} label="Log Discussion" />
                                    <QuickActionButton icon={Users} label="View Mentees" />
                                    <QuickActionButton icon={FileText} label="Review Requests" />
                                </>
                            )}
                            {role === 'FINANCE' && (
                                <>
                                    <QuickActionButton icon={DollarSign} label="Process Payroll" />
                                    <QuickActionButton icon={FileText} label="View Reports" />
                                    <QuickActionButton icon={CheckCircle} label="Mark as Paid" />
                                </>
                            )}
                            {role === 'ADMIN' && (
                                <>
                                    <QuickActionButton icon={Users} label="Manage Users" />
                                    <QuickActionButton icon={FileText} label="View All Requests" />
                                    <QuickActionButton icon={AlertCircle} label="View Audit Logs" />
                                </>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function QuickActionButton({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>, label: string }) {
    return (
        <button className="flex items-center gap-3 w-full p-3 rounded-lg border hover:bg-accent hover:text-accent-foreground transition-colors text-left">
            <Icon className="h-5 w-5 text-primary" />
            <span className="font-medium">{label}</span>
        </button>
    );
}
