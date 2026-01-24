import { useState } from 'react';
import { mockStipendHistory, mockInterns } from '@/lib/mockData';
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
    Search,
    Plus,
    TrendingUp,
    TrendingDown,
    DollarSign,
    Calendar,
    ArrowRight
} from 'lucide-react';

export function StipendsPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

    // Filter stipend history
    const filteredHistory = mockStipendHistory.filter(record => {
        const intern = mockInterns.find(i => i.id === record.userId);
        return intern?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            record.reason.toLowerCase().includes(searchQuery.toLowerCase());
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

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const getChangeIndicator = (prev: number, next: number) => {
        const diff = next - prev;
        const percentage = ((diff / prev) * 100).toFixed(1);

        if (diff > 0) {
            return (
                <div className="flex items-center gap-1 text-green-600">
                    <TrendingUp className="h-4 w-4" />
                    <span>+{formatCurrency(diff)} ({percentage}%)</span>
                </div>
            );
        } else if (diff < 0) {
            return (
                <div className="flex items-center gap-1 text-red-600">
                    <TrendingDown className="h-4 w-4" />
                    <span>{formatCurrency(diff)} ({percentage}%)</span>
                </div>
            );
        }
        return <span className="text-muted-foreground">No change</span>;
    };

    // Stats
    const totalChanges = filteredHistory.length;
    const totalIncreases = filteredHistory.filter(r => r.newAmount > r.previousAmount).length;
    const avgIncrease = filteredHistory.length > 0
        ? filteredHistory.reduce((acc, r) => acc + (r.newAmount - r.previousAmount), 0) / filteredHistory.length
        : 0;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Stipend Management</h1>
                    <p className="text-muted-foreground">Track and manage intern stipend changes</p>
                </div>
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Update Stipend
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg">
                        <DialogHeader>
                            <DialogTitle>Update Intern Stipend</DialogTitle>
                            <DialogDescription>
                                Record a stipend change for an intern with reason and effective date.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="intern">Select Intern</Label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Choose an intern" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {mockInterns.filter(i => i.status === 'ACTIVE').map(intern => (
                                            <SelectItem key={intern.id} value={intern.id}>
                                                <div className="flex items-center justify-between w-full">
                                                    <span>{intern.name}</span>
                                                    <span className="text-muted-foreground ml-2">
                                                        (Current: {formatCurrency(intern.currentStipend || 0)})
                                                    </span>
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="newAmount">New Stipend Amount (₹)</Label>
                                    <Input id="newAmount" type="number" placeholder="Enter amount" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="effectiveDate">Effective From</Label>
                                    <Input id="effectiveDate" type="date" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="reason">Reason for Change</Label>
                                <textarea
                                    id="reason"
                                    className="flex min-h-20 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                    placeholder="Explain the reason for this stipend change..."
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={() => setIsAddDialogOpen(false)}>
                                Update Stipend
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Total Changes</p>
                                <p className="text-2xl font-bold">{totalChanges}</p>
                            </div>
                            <DollarSign className="h-8 w-8 text-primary opacity-80" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Increases</p>
                                <p className="text-2xl font-bold">{totalIncreases}</p>
                            </div>
                            <TrendingUp className="h-8 w-8 text-green-500 opacity-80" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Avg. Change</p>
                                <p className="text-2xl font-bold">{formatCurrency(avgIncrease)}</p>
                            </div>
                            <Calendar className="h-8 w-8 text-blue-500 opacity-80" />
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
                            placeholder="Search by intern name or reason..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Stipend History Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Stipend Change History</CardTitle>
                    <CardDescription>
                        All recorded stipend changes with effective dates and reasons
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Intern</TableHead>
                                <TableHead>Previous</TableHead>
                                <TableHead></TableHead>
                                <TableHead>New</TableHead>
                                <TableHead>Change</TableHead>
                                <TableHead>Effective Date</TableHead>
                                <TableHead>Reason</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredHistory.map((record) => (
                                <TableRow key={record.id}>
                                    <TableCell className="font-medium">
                                        {getInternName(record.userId)}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {formatCurrency(record.previousAmount)}
                                    </TableCell>
                                    <TableCell>
                                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                                    </TableCell>
                                    <TableCell className="font-medium">
                                        {formatCurrency(record.newAmount)}
                                    </TableCell>
                                    <TableCell>
                                        {getChangeIndicator(record.previousAmount, record.newAmount)}
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">
                                            {formatDate(record.effectiveDate)}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="max-w-[200px]">
                                        <p className="text-sm text-muted-foreground truncate">
                                            {record.reason}
                                        </p>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
