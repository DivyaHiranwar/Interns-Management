import { useState } from 'react';
import { getAllAccounts, getAccountsByRole } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Search,
    Plus,
    MoreHorizontal,
    KeyRound,
    Trash2,
    Users,
    UserCog,
    Briefcase,
    Calculator,
    Filter,
} from 'lucide-react';
import { CreateAccountDialog } from '@/components/CreateAccountDialog';
import { UpdatePasswordDialog } from '@/components/UpdatePasswordDialog';
import { DeleteAccountDialog } from '@/components/DeleteAccountDialog';
import type { Account, AccountStatus, UserRole } from '@/types';

export function AccountsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [roleFilter, setRoleFilter] = useState<string>('all');
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [isUpdatePasswordDialogOpen, setIsUpdatePasswordDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);

    // Get accounts based on filter
    const allAccounts = roleFilter === 'all' ? getAllAccounts() : getAccountsByRole(roleFilter);

    // Apply search filter
    const filteredAccounts = allAccounts.filter(account =>
        account.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        account.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        account.department?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Calculate stats
    const stats = {
        total: getAllAccounts().length,
        interns: getAccountsByRole('INTERN').length,
        hr: getAccountsByRole('HR').length,
        managers: getAccountsByRole('MANAGER').length,
        finance: getAccountsByRole('FINANCE').length,
    };

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const getRoleBadge = (role: UserRole) => {
        switch (role) {
            case 'INTERN':
                return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Intern</Badge>;
            case 'HR':
                return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">HR</Badge>;
            case 'MANAGER':
                return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Manager</Badge>;
            case 'FINANCE':
                return <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Finance</Badge>;
            default:
                return <Badge variant="outline">{role}</Badge>;
        }
    };

    const getStatusBadge = (status: AccountStatus) => {
        switch (status) {
            case 'ACTIVE':
                return <Badge variant="success">Active</Badge>;
            case 'SUSPENDED':
                return <Badge variant="secondary">Suspended</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    const handleUpdatePassword = (account: Account) => {
        setSelectedAccount(account);
        setIsUpdatePasswordDialogOpen(true);
    };

    const handleDeleteAccount = (account: Account) => {
        setSelectedAccount(account);
        setIsDeleteDialogOpen(true);
    };

    const handleSuccess = () => {
        // Force re-render to show updated data
        setRefreshKey(prev => prev + 1);
    };

    return (
        <div className="space-y-6" key={refreshKey}>
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Account Management</h1>
                    <p className="text-muted-foreground">Manage user accounts and credentials</p>
                </div>
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Account
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-5">
                <Card className="cursor-pointer hover:bg-accent/50 transition-colors" onClick={() => setRoleFilter('all')}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Accounts</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.total}</div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:bg-accent/50 transition-colors" onClick={() => setRoleFilter('INTERN')}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Interns</CardTitle>
                        <Users className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">{stats.interns}</div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:bg-accent/50 transition-colors" onClick={() => setRoleFilter('HR')}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">HR</CardTitle>
                        <UserCog className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-600">{stats.hr}</div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:bg-accent/50 transition-colors" onClick={() => setRoleFilter('MANAGER')}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Managers</CardTitle>
                        <Briefcase className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">{stats.managers}</div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:bg-accent/50 transition-colors" onClick={() => setRoleFilter('FINANCE')}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Finance</CardTitle>
                        <Calculator className="h-4 w-4 text-amber-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-amber-600">{stats.finance}</div>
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
                                placeholder="Search by name, email, or department..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                        <Select value={roleFilter} onValueChange={setRoleFilter}>
                            <SelectTrigger className="w-full sm:w-40">
                                <Filter className="mr-2 h-4 w-4" />
                                <SelectValue placeholder="Role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Roles</SelectItem>
                                <SelectItem value="INTERN">Interns</SelectItem>
                                <SelectItem value="HR">HR</SelectItem>
                                <SelectItem value="MANAGER">Managers</SelectItem>
                                <SelectItem value="FINANCE">Finance</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Accounts Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Accounts ({filteredAccounts.length})</CardTitle>
                    <CardDescription>
                        Manage user credentials and access
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Created</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredAccounts.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                                        No accounts found
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredAccounts.map((account) => (
                                    <TableRow key={account.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-9 w-9">
                                                    <AvatarFallback className="bg-primary/10 text-primary text-sm">
                                                        {getInitials(account.name)}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{account.name}</p>
                                                    <p className="text-sm text-muted-foreground">{account.email}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{getRoleBadge(account.role)}</TableCell>
                                        <TableCell>
                                            {account.department ? (
                                                <span className="text-sm">{account.department}</span>
                                            ) : (
                                                <span className="text-sm text-muted-foreground">—</span>
                                            )}
                                        </TableCell>
                                        <TableCell>{getStatusBadge(account.status)}</TableCell>
                                        <TableCell>
                                            <span className="text-sm">{formatDate(account.createdAt)}</span>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem onClick={() => handleUpdatePassword(account)}>
                                                        <KeyRound className="mr-2 h-4 w-4" />
                                                        Update Password
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem
                                                        onClick={() => handleDeleteAccount(account)}
                                                        className="text-destructive focus:text-destructive"
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Delete Account
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Dialogs */}
            <CreateAccountDialog
                open={isCreateDialogOpen}
                onOpenChange={setIsCreateDialogOpen}
                onSuccess={handleSuccess}
            />
            <UpdatePasswordDialog
                account={selectedAccount}
                open={isUpdatePasswordDialogOpen}
                onOpenChange={setIsUpdatePasswordDialogOpen}
                onSuccess={handleSuccess}
            />
            <DeleteAccountDialog
                account={selectedAccount}
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                onSuccess={handleSuccess}
            />
        </div>
    );
}
