import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { mockPayroll, mockInterns } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Search,
    DollarSign,
    CheckCircle,
    Clock,
    AlertCircle,
    XCircle,
    MoreHorizontal,
    Download,
    Filter
} from 'lucide-react';
import type { PayrollStatus } from '@/types';

export function PayrollPage() {
    const { user } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [monthFilter, setMonthFilter] = useState<string>('all');

    // Filter payroll based on role
    const roleFilteredPayroll = user?.role === 'INTERN'
        ? mockPayroll.filter(pay => pay.userId === user.id)
        : mockPayroll;

    // Apply filters
    const filteredPayroll = roleFilteredPayroll.filter(record => {
        const intern = mockInterns.find(i => i.id === record.userId);
        const matchesSearch = intern?.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
        const matchesMonth = monthFilter === 'all' || `${record.month}-${record.year}` === monthFilter;

        return matchesSearch && matchesStatus && matchesMonth;
    });

    const getInternName = (id: string) => {
        const intern = mockInterns.find(i => i.id === id);
        return intern?.name || 'Unknown';
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const getMonthName = (month: number, year: number) => {
        const date = new Date(year, month - 1);
        return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    };

    const getStatusBadge = (status: PayrollStatus) => {
        switch (status) {
            case 'PAID':
                return (
                    <Badge variant="success" className="flex items-center gap-1 w-fit">
                        <CheckCircle className="h-3 w-3" />
                        Paid
                    </Badge>
                );
            case 'PROCESSED':
                return (
                    <Badge variant="default" className="flex items-center gap-1 w-fit bg-blue-500">
                        <Clock className="h-3 w-3" />
                        Processed
                    </Badge>
                );
            case 'PENDING':
                return (
                    <Badge variant="warning" className="flex items-center gap-1 w-fit">
                        <AlertCircle className="h-3 w-3" />
                        Pending
                    </Badge>
                );
            case 'FAILED':
                return (
                    <Badge variant="destructive" className="flex items-center gap-1 w-fit">
                        <XCircle className="h-3 w-3" />
                        Failed
                    </Badge>
                );
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    // Get unique months for filter
    const uniqueMonths = [...new Set(mockPayroll.map(p => `${p.month}-${p.year}`))];

    // Stats
    const stats = {
        paid: filteredPayroll.filter(p => p.status === 'PAID').length,
        processed: filteredPayroll.filter(p => p.status === 'PROCESSED').length,
        pending: filteredPayroll.filter(p => p.status === 'PENDING').length,
        failed: filteredPayroll.filter(p => p.status === 'FAILED').length,
        totalAmount: filteredPayroll.reduce((acc, p) => acc + p.amount, 0),
    };

    const canUpdatePayroll = user?.role === 'FINANCE' || user?.role === 'ADMIN';

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Payroll</h1>
                    <p className="text-muted-foreground">
                        {user?.role === 'INTERN'
                            ? 'View your payroll status and history'
                            : 'Track and manage intern payroll'}
                    </p>
                </div>
                {canUpdatePayroll && (
                    <div className="flex gap-2">
                        <Button variant="outline">
                            <Download className="mr-2 h-4 w-4" />
                            Export
                        </Button>
                        <Button>
                            Process Payroll
                        </Button>
                    </div>
                )}
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Total Amount</p>
                                <p className="text-xl font-bold">{formatCurrency(stats.totalAmount)}</p>
                            </div>
                            <DollarSign className="h-6 w-6 text-primary opacity-80" />
                        </div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter('PAID')}>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Paid</p>
                                <p className="text-xl font-bold">{stats.paid}</p>
                            </div>
                            <CheckCircle className="h-6 w-6 text-green-500 opacity-80" />
                        </div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter('PROCESSED')}>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Processed</p>
                                <p className="text-xl font-bold">{stats.processed}</p>
                            </div>
                            <Clock className="h-6 w-6 text-blue-500 opacity-80" />
                        </div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter('PENDING')}>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Pending</p>
                                <p className="text-xl font-bold">{stats.pending}</p>
                            </div>
                            <AlertCircle className="h-6 w-6 text-yellow-500 opacity-80" />
                        </div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter('FAILED')}>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Failed</p>
                                <p className="text-xl font-bold">{stats.failed}</p>
                            </div>
                            <XCircle className="h-6 w-6 text-red-500 opacity-80" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="pt-6">
                    <div className="flex flex-col gap-4 sm:flex-row">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                placeholder="Search by intern name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full sm:w-40">
                                <Filter className="mr-2 h-4 w-4" />
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="PAID">Paid</SelectItem>
                                <SelectItem value="PROCESSED">Processed</SelectItem>
                                <SelectItem value="PENDING">Pending</SelectItem>
                                <SelectItem value="FAILED">Failed</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={monthFilter} onValueChange={setMonthFilter}>
                            <SelectTrigger className="w-full sm:w-44">
                                <SelectValue placeholder="Month" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Months</SelectItem>
                                {uniqueMonths.map(m => {
                                    const [month, year] = m.split('-').map(Number);
                                    return (
                                        <SelectItem key={m} value={m}>
                                            {getMonthName(month, year)}
                                        </SelectItem>
                                    );
                                })}
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Payroll Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Payroll Records ({filteredPayroll.length})</CardTitle>
                    <CardDescription>
                        Monthly payroll status for all interns
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Intern</TableHead>
                                <TableHead>Month</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Processed Date</TableHead>
                                <TableHead>Remarks</TableHead>
                                {canUpdatePayroll && (
                                    <TableHead className="text-right">Actions</TableHead>
                                )}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredPayroll.map((record) => (
                                <TableRow key={record.id}>
                                    <TableCell className="font-medium">
                                        {getInternName(record.userId)}
                                    </TableCell>
                                    <TableCell>
                                        {getMonthName(record.month, record.year)}
                                    </TableCell>
                                    <TableCell className="font-medium">
                                        {formatCurrency(record.amount)}
                                    </TableCell>
                                    <TableCell>
                                        {getStatusBadge(record.status)}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {record.processedDate ? formatDate(record.processedDate) : '-'}
                                    </TableCell>
                                    <TableCell className="max-w-[150px]">
                                        <p className="text-sm text-muted-foreground truncate">
                                            {record.remarks || '-'}
                                        </p>
                                    </TableCell>
                                    {canUpdatePayroll && (
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem>
                                                        <CheckCircle className="mr-2 h-4 w-4" />
                                                        Mark as Paid
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem>
                                                        <Clock className="mr-2 h-4 w-4" />
                                                        Mark as Processed
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem>
                                                        <XCircle className="mr-2 h-4 w-4" />
                                                        Mark as Failed
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    )}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
