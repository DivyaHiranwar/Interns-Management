import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { AlertTriangle } from 'lucide-react';
import { deleteAccount } from '@/lib/mockData';
import type { Account } from '@/types';

interface DeleteAccountDialogProps {
    account: Account | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess?: () => void;
}

export function DeleteAccountDialog({
    account,
    open,
    onOpenChange,
    onSuccess,
}: DeleteAccountDialogProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleClose = (isOpen: boolean) => {
        if (!isOpen) {
            setError(null);
            setIsDeleting(false);
        }
        onOpenChange(isOpen);
    };

    const handleDelete = () => {
        if (!account) return;

        setIsDeleting(true);
        setError(null);

        // Simulate async operation
        setTimeout(() => {
            const success = deleteAccount(account.id);

            if (success) {
                onSuccess?.();
                handleClose(false);
            } else {
                setError('Failed to delete account. Please try again.');
            }
            setIsDeleting(false);
        }, 500);
    };

    if (!account) return null;

    const getRoleLabel = (role: string) => {
        switch (role) {
            case 'INTERN': return 'Intern';
            case 'HR': return 'HR';
            case 'MANAGER': return 'Manager';
            case 'FINANCE': return 'Finance';
            default: return role;
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-destructive">
                        <AlertTriangle className="h-5 w-5" />
                        Delete Account
                    </DialogTitle>
                    <DialogDescription>
                        This action cannot be undone. The account will be permanently deleted.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                    {error && (
                        <div className="mb-4 rounded-md bg-destructive/15 px-3 py-2 text-sm text-destructive">
                            {error}
                        </div>
                    )}

                    <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4 space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Name</span>
                            <span className="font-medium">{account.name}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Email</span>
                            <span className="font-medium">{account.email}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Role</span>
                            <span className="font-medium">{getRoleLabel(account.role)}</span>
                        </div>
                    </div>

                    <p className="mt-4 text-sm text-muted-foreground">
                        Are you sure you want to delete this account? The user will no longer be able to access the system.
                    </p>
                </div>
                <DialogFooter className="gap-2 sm:gap-0">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleClose(false)}
                        disabled={isDeleting}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={isDeleting}
                    >
                        {isDeleting ? 'Deleting...' : 'Delete Account'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
