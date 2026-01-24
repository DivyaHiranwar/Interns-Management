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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Eye, EyeOff, Shuffle, Check, Copy } from 'lucide-react';
import { createAccount, isEmailTaken, mockInterns } from '@/lib/mockData';
import type { User } from '@/types';

interface AddInternDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess?: () => void;
}

// Generate a random password
function generatePassword(length: number = 10): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%';
    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

export function AddInternDialog({
    open,
    onOpenChange,
    onSuccess,
}: AddInternDialogProps) {
    // Form state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [department, setDepartment] = useState('');
    const [joinDate, setJoinDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [stipend, setStipend] = useState('');
    const [mentorId, setMentorId] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [createdCredentials, setCreatedCredentials] = useState<{
        email: string;
        password: string;
        name: string;
    } | null>(null);
    const [copied, setCopied] = useState(false);

    const resetForm = () => {
        setName('');
        setEmail('');
        setPhone('');
        setDepartment('');
        setJoinDate('');
        setEndDate('');
        setStipend('');
        setMentorId('');
        setPassword('');
        setShowPassword(true);
        setError(null);
        setCreatedCredentials(null);
        setCopied(false);
    };

    const handleClose = (isOpen: boolean) => {
        if (!isOpen) {
            resetForm();
        }
        onOpenChange(isOpen);
    };

    const handleGeneratePassword = () => {
        const newPassword = generatePassword();
        setPassword(newPassword);
        setShowPassword(true);
    };

    const handleCopyCredentials = () => {
        if (createdCredentials) {
            const text = `Name: ${createdCredentials.name}\nEmail: ${createdCredentials.email}\nPassword: ${createdCredentials.password}`;
            navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        // Validation
        if (!name.trim()) {
            setError('Full name is required');
            return;
        }
        if (!email.trim()) {
            setError('Email is required');
            return;
        }
        if (!email.includes('@')) {
            setError('Please enter a valid email address');
            return;
        }
        if (!password.trim()) {
            setError('Password is required for account creation');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }
        if (!department) {
            setError('Please select a department');
            return;
        }
        if (!joinDate) {
            setError('Join date is required');
            return;
        }
        if (!endDate) {
            setError('End date is required');
            return;
        }
        if (isEmailTaken(email)) {
            setError('An account with this email already exists');
            return;
        }

        // Create account for the intern
        createAccount({
            email: email.trim(),
            name: name.trim(),
            password: password,
            role: 'INTERN',
            status: 'ACTIVE',
            department: department,
            phone: phone.trim() || undefined,
        });

        // Also add to mockInterns for the Interns list
        const newIntern: User = {
            id: `intern-${Date.now()}`,
            email: email.trim(),
            name: name.trim(),
            role: 'INTERN',
            phone: phone.trim() || undefined,
            department: department,
            joinDate: joinDate,
            endDate: endDate,
            currentStipend: stipend ? parseInt(stipend) : undefined,
            status: 'ACTIVE',
            mentorId: mentorId || undefined,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        mockInterns.push(newIntern);

        // Show success with credentials
        setCreatedCredentials({
            email: email.trim(),
            password: password,
            name: name.trim(),
        });
    };

    const handleDone = () => {
        onSuccess?.();
        handleClose(false);
    };

    // Success view with credentials
    if (createdCredentials) {
        return (
            <Dialog open={open} onOpenChange={handleClose}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Check className="h-5 w-5 text-green-500" />
                            Intern Added Successfully
                        </DialogTitle>
                        <DialogDescription>
                            Share these login credentials with the new intern.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="rounded-lg border bg-muted/50 p-4 space-y-3">
                            <div>
                                <p className="text-sm text-muted-foreground">Name</p>
                                <p className="font-medium">{createdCredentials.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Email</p>
                                <p className="font-medium">{createdCredentials.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Password</p>
                                <p className="font-mono font-medium">{createdCredentials.password}</p>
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
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Add New Intern</DialogTitle>
                    <DialogDescription>
                        Fill in the details to register a new intern. An account will be created automatically.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        {error && (
                            <div className="rounded-md bg-destructive/15 px-3 py-2 text-sm text-destructive">
                                {error}
                            </div>
                        )}

                        {/* Personal Info */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name <span className="text-destructive">*</span></Label>
                                <Input
                                    id="name"
                                    placeholder="Enter full name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email <span className="text-destructive">*</span></Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Account Password */}
                        <div className="rounded-lg border bg-muted/30 p-4">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password">
                                        Login Password <span className="text-destructive">*</span>
                                    </Label>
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
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter password for intern account"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="pr-10 bg-background"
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
                                <p className="text-xs text-muted-foreground">
                                    This password will be used by the intern to log in
                                </p>
                            </div>
                        </div>

                        {/* Contact & Department */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone</Label>
                                <Input
                                    id="phone"
                                    placeholder="Enter phone number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="department">Department <span className="text-destructive">*</span></Label>
                                <Select value={department} onValueChange={setDepartment}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select department" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Engineering">Engineering</SelectItem>
                                        <SelectItem value="Design">Design</SelectItem>
                                        <SelectItem value="Marketing">Marketing</SelectItem>
                                        <SelectItem value="Product">Product</SelectItem>
                                        <SelectItem value="HR">HR</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Dates */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="joinDate">Join Date <span className="text-destructive">*</span></Label>
                                <Input
                                    id="joinDate"
                                    type="date"
                                    value={joinDate}
                                    onChange={(e) => setJoinDate(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="endDate">End Date <span className="text-destructive">*</span></Label>
                                <Input
                                    id="endDate"
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Stipend & Mentor */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="stipend">Monthly Stipend (₹)</Label>
                                <Input
                                    id="stipend"
                                    type="number"
                                    placeholder="Enter stipend amount"
                                    value={stipend}
                                    onChange={(e) => setStipend(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="mentor">Assign Mentor</Label>
                                <Select value={mentorId} onValueChange={setMentorId}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select mentor" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="101">Mike Manager</SelectItem>
                                        <SelectItem value="102">Lisa Lead</SelectItem>
                                        <SelectItem value="103">Tom Tech</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => handleClose(false)}>
                            Cancel
                        </Button>
                        <Button type="submit">Add Intern</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
