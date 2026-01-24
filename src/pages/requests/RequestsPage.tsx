import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { mockRequests, mockInterns } from '@/lib/mockData';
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
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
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
    Eye,
    MessageSquare,
    CheckCircle,
    Clock,
    AlertCircle,
    Filter,
    ArrowRight
} from 'lucide-react';
import type { Request, RequestStatus, RequestPriority, RequestCategory } from '@/types';

export function RequestsPage() {
    const { user } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [categoryFilter, setCategoryFilter] = useState<string>('all');
    const [priorityFilter, setPriorityFilter] = useState<string>('all');
    const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
    const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

    // Filter requests based on role
    const roleFilteredRequests = user?.role === 'INTERN'
        ? mockRequests.filter(req => req.createdById === user.id)
        : mockRequests;

    // Apply filters
    const filteredRequests = roleFilteredRequests.filter(request => {
        const matchesSearch =
            request.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            request.description?.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
        const matchesCategory = categoryFilter === 'all' || request.category === categoryFilter;
        const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    });

    const getStatusBadge = (status: RequestStatus) => {
        switch (status) {
            case 'OPEN':
                return <Badge variant="default" className="bg-blue-500">Open</Badge>;
            case 'IN_PROGRESS':
                return <Badge variant="warning">In Progress</Badge>;
            case 'RESOLVED':
                return <Badge variant="success">Resolved</Badge>;
            case 'CLOSED':
                return <Badge variant="secondary">Closed</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    const getPriorityBadge = (priority: RequestPriority) => {
        switch (priority) {
            case 'HIGH':
                return <Badge variant="destructive">High</Badge>;
            case 'MEDIUM':
                return <Badge variant="warning">Medium</Badge>;
            case 'LOW':
                return <Badge variant="outline">Low</Badge>;
            default:
                return <Badge variant="outline">{priority}</Badge>;
        }
    };

    const getCategoryIcon = (category: RequestCategory) => {
        switch (category) {
            case 'LEAVE':
                return <Clock className="h-4 w-4 text-blue-500" />;
            case 'DOCUMENT':
                return <AlertCircle className="h-4 w-4 text-purple-500" />;
            case 'STIPEND':
                return <CheckCircle className="h-4 w-4 text-green-500" />;
            default:
                return <MessageSquare className="h-4 w-4 text-gray-500" />;
        }
    };

    const getInternName = (id: string) => {
        const intern = mockInterns.find(i => i.id === id);
        return intern?.name || 'Unknown';
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const handleViewRequest = (request: Request) => {
        setSelectedRequest(request);
        setIsViewDialogOpen(true);
    };

    // Stats for cards
    const stats = {
        open: filteredRequests.filter(r => r.status === 'OPEN').length,
        inProgress: filteredRequests.filter(r => r.status === 'IN_PROGRESS').length,
        resolved: filteredRequests.filter(r => r.status === 'RESOLVED').length,
        closed: filteredRequests.filter(r => r.status === 'CLOSED').length,
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Requests & Queries</h1>
                    <p className="text-muted-foreground">
                        {user?.role === 'INTERN' ? 'Manage your requests' : 'Manage all requests and queries'}
                    </p>
                </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            New Request
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg">
                        <DialogHeader>
                            <DialogTitle>Create New Request</DialogTitle>
                            <DialogDescription>
                                Submit a new request or query. It will be assigned to the appropriate person.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input id="title" placeholder="Brief title for your request" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="category">Category</Label>
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="LEAVE">Leave</SelectItem>
                                            <SelectItem value="DOCUMENT">Document</SelectItem>
                                            <SelectItem value="STIPEND">Stipend</SelectItem>
                                            <SelectItem value="OTHER">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="priority">Priority</Label>
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select priority" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="LOW">Low</SelectItem>
                                            <SelectItem value="MEDIUM">Medium</SelectItem>
                                            <SelectItem value="HIGH">High</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <textarea
                                    id="description"
                                    className="flex min-h-24 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    placeholder="Provide details about your request..."
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={() => setIsAddDialogOpen(false)}>
                                Submit Request
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Status Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter('OPEN')}>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Open</p>
                                <p className="text-2xl font-bold">{stats.open}</p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <AlertCircle className="h-5 w-5 text-blue-500" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter('IN_PROGRESS')}>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">In Progress</p>
                                <p className="text-2xl font-bold">{stats.inProgress}</p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-yellow-100 flex items-center justify-center">
                                <Clock className="h-5 w-5 text-yellow-500" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter('RESOLVED')}>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Resolved</p>
                                <p className="text-2xl font-bold">{stats.resolved}</p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                                <CheckCircle className="h-5 w-5 text-green-500" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setStatusFilter('CLOSED')}>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Closed</p>
                                <p className="text-2xl font-bold">{stats.closed}</p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                                <CheckCircle className="h-5 w-5 text-gray-500" />
                            </div>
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
                                placeholder="Search requests..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full sm:w-36">
                                <Filter className="mr-2 h-4 w-4" />
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="OPEN">Open</SelectItem>
                                <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                                <SelectItem value="RESOLVED">Resolved</SelectItem>
                                <SelectItem value="CLOSED">Closed</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="w-full sm:w-36">
                                <SelectValue placeholder="Category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Categories</SelectItem>
                                <SelectItem value="LEAVE">Leave</SelectItem>
                                <SelectItem value="DOCUMENT">Document</SelectItem>
                                <SelectItem value="STIPEND">Stipend</SelectItem>
                                <SelectItem value="OTHER">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                            <SelectTrigger className="w-full sm:w-36">
                                <SelectValue placeholder="Priority" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Priority</SelectItem>
                                <SelectItem value="HIGH">High</SelectItem>
                                <SelectItem value="MEDIUM">Medium</SelectItem>
                                <SelectItem value="LOW">Low</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Requests Table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Requests ({filteredRequests.length})</CardTitle>
                    <CardDescription>
                        Click on a request to view details and add comments
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[50%]">Request</TableHead>
                                <TableHead>Raised By</TableHead>
                                <TableHead>Priority</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredRequests.map((request) => (
                                <TableRow key={request.id} className="cursor-pointer" onClick={() => handleViewRequest(request)}>
                                    <TableCell>
                                        <div className="flex items-start gap-3">
                                            {getCategoryIcon(request.category)}
                                            <div>
                                                <p className="font-medium">{request.title}</p>
                                                <p className="text-sm text-muted-foreground line-clamp-1">
                                                    {request.description}
                                                </p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{getInternName(request.createdById)}</TableCell>
                                    <TableCell>{getPriorityBadge(request.priority)}</TableCell>
                                    <TableCell>{getStatusBadge(request.status)}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">
                                        {formatDate(request.createdAt)}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleViewRequest(request); }}>
                                                    <Eye className="mr-2 h-4 w-4" />
                                                    View Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                                    <MessageSquare className="mr-2 h-4 w-4" />
                                                    Add Comment
                                                </DropdownMenuItem>
                                                {user?.role !== 'INTERN' && (
                                                    <>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                                            <ArrowRight className="mr-2 h-4 w-4" />
                                                            Change Status
                                                        </DropdownMenuItem>
                                                    </>
                                                )}
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* View Request Dialog */}
            <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <div className="flex items-center gap-2">
                            {selectedRequest && getCategoryIcon(selectedRequest.category)}
                            <DialogTitle>{selectedRequest?.title}</DialogTitle>
                        </div>
                    </DialogHeader>
                    {selectedRequest && (
                        <div className="space-y-6">
                            {/* Status and Priority */}
                            <div className="flex items-center gap-3">
                                {getStatusBadge(selectedRequest.status)}
                                {getPriorityBadge(selectedRequest.priority)}
                                <Badge variant="outline">{selectedRequest.category}</Badge>
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <h4 className="font-medium">Description</h4>
                                <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                                    {selectedRequest.description}
                                </p>
                            </div>

                            {/* Meta Info */}
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-muted-foreground">Raised By</p>
                                    <p className="font-medium">{getInternName(selectedRequest.createdById)}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Assigned To</p>
                                    <p className="font-medium">
                                        {selectedRequest.assignedToId ? getInternName(selectedRequest.assignedToId) : 'Unassigned'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Created</p>
                                    <p className="font-medium">{formatDateTime(selectedRequest.createdAt)}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Last Updated</p>
                                    <p className="font-medium">{formatDateTime(selectedRequest.updatedAt)}</p>
                                </div>
                            </div>

                            {/* Comments Section Placeholder */}
                            <div className="space-y-2 border-t pt-4">
                                <h4 className="font-medium">Comments</h4>
                                <div className="text-sm text-muted-foreground bg-muted p-3 rounded-lg text-center">
                                    No comments yet. Be the first to comment.
                                </div>
                                <div className="flex gap-2">
                                    <Input placeholder="Add a comment..." />
                                    <Button>Send</Button>
                                </div>
                            </div>
                        </div>
                    )}
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
                            Close
                        </Button>
                        {user?.role !== 'INTERN' && (
                            <Button>Update Status</Button>
                        )}
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
