import { useState } from 'react';
import { mockInterns, getExtensionHistoryByUserId } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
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
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Search,
    Plus,
    MoreHorizontal,
    Eye,
    Edit,
    Mail,
    Phone,
    Calendar,
    DollarSign,
    Filter,
    Download,
    Clock
} from 'lucide-react';
import type { User, UserStatus } from '@/types';
import { ExpiringInternBadge } from '@/components/ExpiringInternBadge';
import { ExtensionDialog } from '@/components/ExtensionDialog';
import { ExtensionHistoryCard } from '@/components/ExtensionHistoryCard';
import { AddInternDialog } from '@/components/AddInternDialog';
import { useAuth } from '@/hooks/useAuth';

export function InternsPage() {
    const { user } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [departmentFilter, setDepartmentFilter] = useState<string>('all');
    const [selectedIntern, setSelectedIntern] = useState<User | null>(null);
    const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [isExtensionDialogOpen, setIsExtensionDialogOpen] = useState(false);
    const [internToExtend, setInternToExtend] = useState<User | null>(null);
    const [refreshKey, setRefreshKey] = useState(0);

    // Get unique departments
    const departments = [...new Set(mockInterns.map(i => i.department).filter(Boolean))];

    // Filter interns
    const filteredInterns = mockInterns.filter(intern => {
        const matchesSearch =
            intern.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            intern.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            intern.department?.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus = statusFilter === 'all' || intern.status === statusFilter;
        const matchesDepartment = departmentFilter === 'all' || intern.department === departmentFilter;

        return matchesSearch && matchesStatus && matchesDepartment;
    });

    const getStatusBadge = (status: UserStatus) => {
        switch (status) {
            case 'ACTIVE':
                return <Badge variant="success">Active</Badge>;
            case 'COMPLETED':
                return <Badge variant="secondary">Completed</Badge>;
            case 'TERMINATED':
                return <Badge variant="destructive">Terminated</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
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

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const handleViewIntern = (intern: User) => {
        setSelectedIntern(intern);
        setIsViewDialogOpen(true);
    };

    const handleExtendInternship = (intern: User) => {
        setInternToExtend(intern);
        setIsExtensionDialogOpen(true);
    };

    const handleExtensionSuccess = () => {
        // Refresh the page or show success message
        // In a real app, this would refresh from the API
    };
    const handleInternAddSuccess = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <div className="space-y-6" key={refreshKey}>
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Interns</h1>
                    <p className="text-muted-foreground">Manage and view all intern profiles</p>
                </div>
                <Button onClick={() => setIsAddDialogOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Intern
                </Button>
                <AddInternDialog
                    open={isAddDialogOpen}
                    onOpenChange={setIsAddDialogOpen}
                    onSuccess={handleInternAddSuccess}
                />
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
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full sm:w-40">
                                <Filter className="mr-2 h-4 w-4" />
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="ACTIVE">Active</SelectItem>
                                <SelectItem value="COMPLETED">Completed</SelectItem>
                                <SelectItem value="TERMINATED">Terminated</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                            <SelectTrigger className="w-full sm:w-40">
                                <SelectValue placeholder="Department" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Departments</SelectItem>
                                {departments.map(dept => (
                                    <SelectItem key={dept} value={dept!}>{dept}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Button variant="outline">
                            <Download className="mr-2 h-4 w-4" />
                            Export
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Interns Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Interns ({filteredInterns.length})</CardTitle>
                    <CardDescription>
                        A list of all registered interns in the system
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Intern</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Duration</TableHead>
                                <TableHead>Stipend</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredInterns.map((intern) => (
                                <TableRow key={intern.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-9 w-9">
                                                <AvatarFallback className="bg-primary/10 text-primary text-sm">
                                                    {getInitials(intern.name)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium">{intern.name}</p>
                                                <p className="text-sm text-muted-foreground">{intern.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{intern.department}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className="text-sm">
                                            <p>{formatDate(intern.joinDate)}</p>
                                            <div className="flex items-center gap-2">
                                                <p className="text-muted-foreground">
                                                    to {formatDate(intern.endDate || '')}
                                                </p>
                                                <ExpiringInternBadge endDate={intern.endDate} size="sm" showDays={false} />
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <span className="font-medium">
                                            {formatCurrency(intern.currentStipend || 0)}
                                        </span>
                                    </TableCell>
                                    <TableCell>{getStatusBadge(intern.status)}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => handleViewIntern(intern)}>
                                                    <Eye className="mr-2 h-4 w-4" />
                                                    View Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    <Edit className="mr-2 h-4 w-4" />
                                                    Edit
                                                </DropdownMenuItem>
                                                {user?.role === 'HR' && intern.status === 'ACTIVE' && (
                                                    <DropdownMenuItem onClick={() => handleExtendInternship(intern)}>
                                                        <Clock className="mr-2 h-4 w-4" />
                                                        Extend Internship
                                                    </DropdownMenuItem>
                                                )}
                                                <DropdownMenuItem>
                                                    <Mail className="mr-2 h-4 w-4" />
                                                    Send Email
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* View Intern Dialog */}
            <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Intern Details</DialogTitle>
                    </DialogHeader>
                    {selectedIntern && (
                        <div className="space-y-6">
                            {/* Profile Header */}
                            <div className="flex items-center gap-4">
                                <Avatar className="h-16 w-16">
                                    <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                                        {getInitials(selectedIntern.name)}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <h3 className="text-xl font-semibold">{selectedIntern.name}</h3>
                                    <p className="text-muted-foreground">{selectedIntern.department}</p>
                                    {getStatusBadge(selectedIntern.status)}
                                </div>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Mail className="h-4 w-4" />
                                        Email
                                    </div>
                                    <p className="font-medium">{selectedIntern.email}</p>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Phone className="h-4 w-4" />
                                        Phone
                                    </div>
                                    <p className="font-medium">{selectedIntern.phone}</p>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Calendar className="h-4 w-4" />
                                        Join Date
                                    </div>
                                    <p className="font-medium">{formatDate(selectedIntern.joinDate)}</p>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Calendar className="h-4 w-4" />
                                        End Date
                                    </div>
                                    <p className="font-medium">{formatDate(selectedIntern.endDate || '')}</p>
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <DollarSign className="h-4 w-4" />
                                        Current Stipend
                                    </div>
                                    <p className="font-medium text-lg">
                                        {formatCurrency(selectedIntern.currentStipend || 0)}
                                    </p>
                                </div>
                            </div>

                            {/* Extension History Section */}
                            {(user?.role === 'HR' || user?.role === 'MANAGER' || selectedIntern.id === user?.id) && (
                                <>
                                    <Separator />
                                    <div>
                                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                                            <Clock className="h-4 w-4" />
                                            Extension History
                                        </h4>
                                        {(() => {
                                            const extensions = getExtensionHistoryByUserId(selectedIntern.id);
                                            if (extensions.length === 0) {
                                                return (
                                                    <p className="text-sm text-muted-foreground">
                                                        No extension history found
                                                    </p>
                                                );
                                            }
                                            return (
                                                <div className="space-y-3">
                                                    {extensions.map((ext) => (
                                                        <ExtensionHistoryCard key={ext.id} extension={ext} />
                                                    ))}
                                                </div>
                                            );
                                        })()}
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
                            Close
                        </Button>
                        <Button>Edit Intern</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Extension Dialog */}
            {internToExtend && (
                <ExtensionDialog
                    intern={internToExtend}
                    open={isExtensionDialogOpen}
                    onOpenChange={setIsExtensionDialogOpen}
                    onSuccess={handleExtensionSuccess}
                />
            )}
        </div>
    );
}
