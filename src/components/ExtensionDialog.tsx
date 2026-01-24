import { useState } from 'react';
import type { User } from '@/types';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from './ui/dialog';
import { Calendar } from 'lucide-react';
import { addExtension, getDaysUntilEnd } from '@/lib/mockData';

interface ExtensionDialogProps {
    intern: User;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess?: () => void;
}

export function ExtensionDialog({ intern, open, onOpenChange, onSuccess }: ExtensionDialogProps) {
    const [newEndDate, setNewEndDate] = useState('');
    const [reason, setReason] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const currentEndDate = intern.endDate || '';
    const daysRemaining = getDaysUntilEnd(currentEndDate);

    // Calculate extension days
    const calculateExtensionDays = () => {
        if (!newEndDate || !currentEndDate) return 0;
        const current = new Date(currentEndDate);
        const newEnd = new Date(newEndDate);
        const diff = newEnd.getTime() - current.getTime();
        return Math.ceil(diff / (1000 * 60 * 60 * 24));
    };

    const extensionDays = calculateExtensionDays();
    const isValidDate = newEndDate && new Date(newEndDate) > new Date(currentEndDate);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isValidDate || !reason.trim()) return;

        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        // Add extension to mock data
        addExtension({
            userId: intern.id,
            previousEndDate: currentEndDate,
            newEndDate: newEndDate,
            extensionDays: extensionDays,
            reason: reason.trim(),
            requestedById: '2', // Mock HR user ID
        });

        setIsSubmitting(false);
        setNewEndDate('');
        setReason('');
        onOpenChange(false);

        if (onSuccess) {
            onSuccess();
        }
    };

    const handleCancel = () => {
        setNewEndDate('');
        setReason('');
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Extend Internship</DialogTitle>
                    <DialogDescription>
                        Extend the internship period for {intern.name}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Current End Date */}
                    <div className="space-y-2">
                        <Label>Current End Date</Label>
                        <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-muted text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>
                                {currentEndDate ? new Date(currentEndDate).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                }) : 'Not set'}
                            </span>
                            {daysRemaining >= 0 && (
                                <span className="ml-auto text-sm">
                                    ({daysRemaining} days remaining)
                                </span>
                            )}
                        </div>
                    </div>

                    {/* New End Date */}
                    <div className="space-y-2">
                        <Label htmlFor="newEndDate">
                            New End Date <span className="text-destructive">*</span>
                        </Label>
                        <Input
                            id="newEndDate"
                            type="date"
                            value={newEndDate}
                            onChange={(e) => setNewEndDate(e.target.value)}
                            min={currentEndDate || undefined}
                            required
                            className="h-10"
                        />
                        {newEndDate && !isValidDate && (
                            <p className="text-sm text-destructive">
                                New end date must be after current end date
                            </p>
                        )}
                    </div>

                    {/* Extension Duration */}
                    {extensionDays > 0 && (
                        <div className="rounded-lg bg-blue-50 dark:bg-blue-950/20 p-3">
                            <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                                Extension Duration: <span className="font-bold">{extensionDays} days</span>
                            </p>
                        </div>
                    )}

                    {/* Reason */}
                    <div className="space-y-2">
                        <Label htmlFor="reason">
                            Reason for Extension <span className="text-destructive">*</span>
                        </Label>
                        <textarea
                            id="reason"
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder="Explain why this extension is needed..."
                            required
                            rows={4}
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        />
                        <p className="text-xs text-muted-foreground">
                            {reason.length} characters
                        </p>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleCancel}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={!isValidDate || !reason.trim() || isSubmitting}
                        >
                            {isSubmitting ? 'Extending...' : 'Confirm Extension'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
