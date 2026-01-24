import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Eye, EyeOff, Copy, Check, Shuffle } from 'lucide-react';
import { updateAccountPassword } from '@/lib/mockData';
import type { Account } from '@/types';

interface UpdatePasswordDialogProps {
    account: Account | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess?: () => void;
}

// Generate a random password
function generatePassword(length: number = 12): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%';
    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

export function UpdatePasswordDialog({
    account,
    open,
    onOpenChange,
    onSuccess,
}: UpdatePasswordDialogProps) {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [updatedCredentials, setUpdatedCredentials] = useState<{
        email: string;
        password: string;
    } | null>(null);
    const [copied, setCopied] = useState(false);

    const resetForm = () => {
        setNewPassword('');
        setConfirmPassword('');
        setShowPassword(true);
        setError(null);
        setUpdatedCredentials(null);
        setCopied(false);
    };

    const handleClose = (isOpen: boolean) => {
        if (!isOpen) {
            resetForm();
        }
        onOpenChange(isOpen);
    };

    const handleGeneratePassword = () => {
        const generated = generatePassword();
        setNewPassword(generated);
        setConfirmPassword(generated);
        setShowPassword(true);
    };

    const handleCopyCredentials = () => {
        if (updatedCredentials) {
            const text = `Email: ${updatedCredentials.email}\nNew Password: ${updatedCredentials.password}`;
            navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!account) return;

        // Validation
        if (!newPassword.trim()) {
            setError('New password is required');
            return;
        }
        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        if (newPassword !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Update password
        const success = updateAccountPassword(account.id, newPassword);

        if (success) {
            setUpdatedCredentials({
                email: account.email,
                password: newPassword,
            });
        } else {
            setError('Failed to update password. Please try again.');
        }
    };

    const handleDone = () => {
        onSuccess?.();
        handleClose(false);
    };

    if (!account) return null;

    // If password was updated, show success view
    if (updatedCredentials) {
        return (
            <Dialog open={open} onOpenChange={handleClose}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Check className="h-5 w-5 text-green-500" />
                            Password Updated
                        </DialogTitle>
                        <DialogDescription>
                            Please share the new password with {account.name}.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="rounded-lg border bg-muted/50 p-4 space-y-3">
                            <div>
                                <p className="text-sm text-muted-foreground">Account</p>
                                <p className="font-medium">{updatedCredentials.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">New Password</p>
                                <p className="font-mono font-medium">{updatedCredentials.password}</p>
                            </div>
                        </div>
                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={handleCopyCredentials}
                        >
                            {copied ? (
                                <>
                                    <Check className="mr-2 h-4 w-4" />
                                    Copied!
                                </>
                            ) : (
                                <>
                                    <Copy className="mr-2 h-4 w-4" />
                                    Copy Credentials
                                </>
                            )}
                        </Button>
                    </div>
                    <DialogFooter>
                        <Button onClick={handleDone}>Done</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Update Password</DialogTitle>
                    <DialogDescription>
                        Set a new password for <strong>{account.name}</strong> ({account.email})
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="space-y-4 py-4">
                        {error && (
                            <div className="rounded-md bg-destructive/15 px-3 py-2 text-sm text-destructive">
                                {error}
                            </div>
                        )}

                        {/* New Password */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="newPassword">New Password <span className="text-destructive">*</span></Label>
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="h-auto p-0 text-xs text-primary hover:text-primary/80"
                                    onClick={handleGeneratePassword}
                                >
                                    <Shuffle className="mr-1 h-3 w-3" />
                                    Generate
                                </Button>
                            </div>
                            <div className="relative">
                                <Input
                                    id="newPassword"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter new password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    className="pr-10"
                                />
                                <button
                                    type="button"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Confirm Password <span className="text-destructive">*</span></Label>
                            <Input
                                id="confirmPassword"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Confirm new password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                            <p className="text-xs text-muted-foreground">
                                Minimum 6 characters
                            </p>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => handleClose(false)}>
                            Cancel
                        </Button>
                        <Button type="submit">Update Password</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
