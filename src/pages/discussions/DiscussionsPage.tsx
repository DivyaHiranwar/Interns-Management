import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { mockDiscussions, mockInterns } from '@/lib/mockData';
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
import { Separator } from '@/components/ui/separator';
import {
    Search,
    Plus,
    MessageSquare,
    CheckCircle,
    Clock,
    Calendar,
    User,
    ListTodo
} from 'lucide-react';
import type { Discussion } from '@/types';

export function DiscussionsPage() {
    const { user } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDiscussion, setSelectedDiscussion] = useState<Discussion | null>(null);
    const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

    // Filter discussions based on role
    const roleFilteredDiscussions = user?.role === 'INTERN'
        ? mockDiscussions.filter(disc => disc.internId === user.id)
        : mockDiscussions;

    // Apply search filter
    const filteredDiscussions = roleFilteredDiscussions.filter(discussion => {
        return discussion.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
            discussion.summary?.toLowerCase().includes(searchQuery.toLowerCase());
    });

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

    const getActionItemStatusBadge = (status: string) => {
        return status === 'COMPLETED'
            ? <Badge variant="success">Completed</Badge>
            : <Badge variant="warning">Pending</Badge>;
    };

    const handleViewDiscussion = (discussion: Discussion) => {
        setSelectedDiscussion(discussion);
        setIsViewDialogOpen(true);
    };

    // Stats
    const totalDiscussions = filteredDiscussions.length;
    const totalActionItems = filteredDiscussions.reduce(
        (acc, d) => acc + (d.actionItems?.length || 0), 0
    );
    const pendingActionItems = filteredDiscussions.reduce(
        (acc, d) => acc + (d.actionItems?.filter(a => a.status === 'PENDING').length || 0), 0
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Discussions</h1>
                    <p className="text-muted-foreground">
                        {user?.role === 'INTERN'
                            ? 'View your discussion logs and action items'
                            : 'Log and track discussions with interns'}
                    </p>
                </div>
                {user?.role !== 'INTERN' && (
                    <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" />
                                Log Discussion
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg">
                            <DialogHeader>
                                <DialogTitle>Log New Discussion</DialogTitle>
                                <DialogDescription>
                                    Record a discussion with an intern and add action items.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="intern">Intern</Label>
                                    <Select>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select intern" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {mockInterns.filter(i => i.status === 'ACTIVE').map(intern => (
                                                <SelectItem key={intern.id} value={intern.id}>
                                                    {intern.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="topic">Topic</Label>
                                        <Input id="topic" placeholder="Discussion topic" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="date">Date</Label>
                                        <Input id="date" type="date" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="summary">Summary</Label>
                                    <textarea
                                        id="summary"
                                        className="flex min-h-24 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                        placeholder="Summary of the discussion..."
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                                    Cancel
                                </Button>
                                <Button onClick={() => setIsAddDialogOpen(false)}>
                                    Save Discussion
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                )}
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Total Discussions</p>
                                <p className="text-2xl font-bold">{totalDiscussions}</p>
                            </div>
                            <MessageSquare className="h-8 w-8 text-primary opacity-80" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Total Action Items</p>
                                <p className="text-2xl font-bold">{totalActionItems}</p>
                            </div>
                            <ListTodo className="h-8 w-8 text-blue-500 opacity-80" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Pending Actions</p>
                                <p className="text-2xl font-bold">{pendingActionItems}</p>
                            </div>
                            <Clock className="h-8 w-8 text-yellow-500 opacity-80" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Search */}
            <Card>
                <CardContent className="pt-6">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder="Search discussions by topic or summary..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Discussions List */}
            <Card>
                <CardHeader>
                    <CardTitle>Discussion Logs</CardTitle>
                    <CardDescription>
                        Click on a discussion to view details and action items
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Topic</TableHead>
                                <TableHead>Intern</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Action Items</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredDiscussions.map((discussion) => (
                                <TableRow
                                    key={discussion.id}
                                    className="cursor-pointer"
                                    onClick={() => handleViewDiscussion(discussion)}
                                >
                                    <TableCell>
                                        <div className="flex items-start gap-3">
                                            <MessageSquare className="h-5 w-5 text-primary mt-0.5" />
                                            <div>
                                                <p className="font-medium">{discussion.topic}</p>
                                                <p className="text-sm text-muted-foreground line-clamp-1">
                                                    {discussion.summary}
                                                </p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{getInternName(discussion.internId)}</TableCell>
                                    <TableCell>{formatDate(discussion.discussionDate)}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm">
                                                {discussion.actionItems?.filter(a => a.status === 'COMPLETED').length || 0}
                                                /{discussion.actionItems?.length || 0}
                                            </span>
                                            {discussion.actionItems?.some(a => a.status === 'PENDING') && (
                                                <Badge variant="warning" className="text-xs">Pending</Badge>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); handleViewDiscussion(discussion); }}>
                                            View
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* View Discussion Dialog */}
            <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <MessageSquare className="h-5 w-5" />
                            {selectedDiscussion?.topic}
                        </DialogTitle>
                    </DialogHeader>
                    {selectedDiscussion && (
                        <div className="space-y-6">
                            {/* Meta Info */}
                            <div className="grid grid-cols-3 gap-4 text-sm">
                                <div className="flex items-center gap-2">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                        <p className="text-muted-foreground">Intern</p>
                                        <p className="font-medium">{getInternName(selectedDiscussion.internId)}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                        <p className="text-muted-foreground">Date</p>
                                        <p className="font-medium">{formatDate(selectedDiscussion.discussionDate)}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                        <p className="text-muted-foreground">Conducted By</p>
                                        <p className="font-medium">Manager</p>
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            {/* Summary */}
                            <div className="space-y-2">
                                <h4 className="font-medium">Discussion Summary</h4>
                                <p className="text-sm text-muted-foreground bg-muted p-4 rounded-lg">
                                    {selectedDiscussion.summary}
                                </p>
                            </div>

                            {/* Action Items */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <h4 className="font-medium">Action Items</h4>
                                    {user?.role !== 'INTERN' && (
                                        <Button variant="outline" size="sm">
                                            <Plus className="mr-2 h-4 w-4" />
                                            Add Item
                                        </Button>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    {selectedDiscussion.actionItems?.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-start justify-between p-3 border rounded-lg"
                                        >
                                            <div className="flex items-start gap-3">
                                                {item.status === 'COMPLETED' ? (
                                                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                                                ) : (
                                                    <Clock className="h-5 w-5 text-yellow-500 mt-0.5" />
                                                )}
                                                <div>
                                                    <p className="text-sm">{item.description}</p>
                                                    {item.dueDate && (
                                                        <p className="text-xs text-muted-foreground mt-1">
                                                            Due: {formatDate(item.dueDate)}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                            {getActionItemStatusBadge(item.status)}
                                        </div>
                                    ))}
                                    {(!selectedDiscussion.actionItems || selectedDiscussion.actionItems.length === 0) && (
                                        <p className="text-sm text-muted-foreground text-center py-4">
                                            No action items recorded
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
                            Close
                        </Button>
                        {user?.role !== 'INTERN' && (
                            <Button>Edit Discussion</Button>
                        )}
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
