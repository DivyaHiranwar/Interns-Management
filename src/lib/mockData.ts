import type { User, Request, Discussion, StipendHistory, Payroll, ExtensionHistory, InternExpiryStatus, Account, AccountStatus } from '@/types';

// Mock Interns Data
export const mockInterns: User[] = [
    {
        id: '1',
        email: 'john.doe@company.com',
        name: 'John Doe',
        role: 'INTERN',
        phone: '+91 9876543210',
        department: 'Engineering',
        joinDate: '2025-11-01',
        endDate: '2026-04-30',
        currentStipend: 25000,
        status: 'ACTIVE',
        mentorId: '101',
        createdAt: '2025-11-01T00:00:00Z',
        updatedAt: '2026-01-15T10:30:00Z',
    },
    {
        id: '2',
        email: 'jane.smith@company.com',
        name: 'Jane Smith',
        role: 'INTERN',
        phone: '+91 9876543211',
        department: 'Design',
        joinDate: '2025-10-15',
        endDate: '2026-03-15',
        currentStipend: 22000,
        status: 'ACTIVE',
        mentorId: '102',
        createdAt: '2025-10-15T00:00:00Z',
        updatedAt: '2026-01-10T14:20:00Z',
    },
    {
        id: '3',
        email: 'mike.johnson@company.com',
        name: 'Mike Johnson',
        role: 'INTERN',
        phone: '+91 9876543212',
        department: 'Marketing',
        joinDate: '2025-12-01',
        endDate: '2026-05-31',
        currentStipend: 20000,
        status: 'ACTIVE',
        mentorId: '103',
        createdAt: '2025-12-01T00:00:00Z',
        updatedAt: '2026-01-18T09:15:00Z',
    },
    {
        id: '4',
        email: 'emily.wilson@company.com',
        name: 'Emily Wilson',
        role: 'INTERN',
        phone: '+91 9876543213',
        department: 'Engineering',
        joinDate: '2025-09-01',
        endDate: '2026-02-28',
        currentStipend: 28000,
        status: 'ACTIVE',
        mentorId: '101',
        createdAt: '2025-09-01T00:00:00Z',
        updatedAt: '2026-01-20T11:45:00Z',
    },
    {
        id: '5',
        email: 'alex.kumar@company.com',
        name: 'Alex Kumar',
        role: 'INTERN',
        phone: '+91 9876543214',
        department: 'Product',
        joinDate: '2025-08-15',
        endDate: '2026-01-15',
        currentStipend: 25000,
        status: 'COMPLETED',
        mentorId: '104',
        createdAt: '2025-08-15T00:00:00Z',
        updatedAt: '2026-01-15T17:00:00Z',
    },
    {
        id: '6',
        email: 'sarah.lee@company.com',
        name: 'Sarah Lee',
        role: 'INTERN',
        phone: '+91 9876543215',
        department: 'Engineering',
        joinDate: '2026-01-02',
        endDate: '2026-06-30',
        currentStipend: 24000,
        status: 'ACTIVE',
        mentorId: '101',
        createdAt: '2026-01-02T00:00:00Z',
        updatedAt: '2026-01-21T08:30:00Z',
    },
];

// Mock Requests Data
export const mockRequests: Request[] = [
    {
        id: 'r1',
        title: 'Leave Request - Personal Emergency',
        description: 'Requesting 2 days leave for a family emergency on Jan 25-26.',
        category: 'LEAVE',
        status: 'OPEN',
        priority: 'HIGH',
        createdById: '1',
        assignedToId: '2',
        createdAt: '2026-01-20T10:00:00Z',
        updatedAt: '2026-01-20T10:00:00Z',
    },
    {
        id: 'r2',
        title: 'Experience Letter Request',
        description: 'Need an experience letter for further education applications.',
        category: 'DOCUMENT',
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        createdById: '5',
        assignedToId: '2',
        createdAt: '2026-01-18T14:30:00Z',
        updatedAt: '2026-01-19T09:00:00Z',
    },
    {
        id: 'r3',
        title: 'Stipend Query - Payment Delay',
        description: 'December stipend has not been credited yet. Please check.',
        category: 'STIPEND',
        status: 'RESOLVED',
        priority: 'HIGH',
        createdById: '3',
        assignedToId: '2',
        createdAt: '2026-01-05T16:00:00Z',
        updatedAt: '2026-01-07T11:30:00Z',
        resolvedAt: '2026-01-07T11:30:00Z',
    },
    {
        id: 'r4',
        title: 'Equipment Request - Laptop Upgrade',
        description: 'Current laptop is slow for development work. Requesting upgrade.',
        category: 'OTHER',
        status: 'OPEN',
        priority: 'LOW',
        createdById: '4',
        createdAt: '2026-01-19T11:00:00Z',
        updatedAt: '2026-01-19T11:00:00Z',
    },
    {
        id: 'r5',
        title: 'Leave Request - Medical Appointment',
        description: 'Half day leave for doctor appointment on Jan 22.',
        category: 'LEAVE',
        status: 'CLOSED',
        priority: 'MEDIUM',
        createdById: '2',
        assignedToId: '2',
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-01-16T10:00:00Z',
        resolvedAt: '2026-01-16T10:00:00Z',
    },
    {
        id: 'r6',
        title: 'Internship Extension Request',
        description: 'Requesting to extend internship by 2 months for project completion.',
        category: 'OTHER',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        createdById: '1',
        assignedToId: '2',
        createdAt: '2026-01-21T08:00:00Z',
        updatedAt: '2026-01-21T08:00:00Z',
    },
];

// Mock Discussions Data
export const mockDiscussions: Discussion[] = [
    {
        id: 'd1',
        topic: 'Performance Review - Q4 2025',
        summary: 'Discussed quarterly performance. John has shown excellent progress in frontend development. Areas for improvement: documentation skills.',
        internId: '1',
        conductedById: '101',
        discussionDate: '2026-01-15',
        createdAt: '2026-01-15T14:00:00Z',
        actionItems: [
            {
                id: 'a1',
                description: 'Complete documentation course on internal learning platform',
                discussionId: 'd1',
                assignedToId: '1',
                dueDate: '2026-01-31',
                status: 'PENDING',
            },
            {
                id: 'a2',
                description: 'Shadow senior developer for code review sessions',
                discussionId: 'd1',
                assignedToId: '1',
                dueDate: '2026-02-15',
                status: 'PENDING',
            },
        ],
    },
    {
        id: 'd2',
        topic: 'Project Assignment Discussion',
        summary: 'Assigned Jane to the new mobile app redesign project. Discussed timeline and expectations.',
        internId: '2',
        conductedById: '102',
        discussionDate: '2026-01-10',
        createdAt: '2026-01-10T11:00:00Z',
        actionItems: [
            {
                id: 'a3',
                description: 'Create initial design mockups',
                discussionId: 'd2',
                assignedToId: '2',
                dueDate: '2026-01-20',
                status: 'COMPLETED',
                completedAt: '2026-01-19T16:00:00Z',
            },
        ],
    },
    {
        id: 'd3',
        topic: 'Mid-Internship Check-in',
        summary: 'Regular check-in with Mike. Discussed challenges with marketing campaigns and provided guidance.',
        internId: '3',
        conductedById: '103',
        discussionDate: '2026-01-18',
        createdAt: '2026-01-18T15:30:00Z',
        actionItems: [
            {
                id: 'a4',
                description: 'Attend marketing analytics workshop',
                discussionId: 'd3',
                assignedToId: '3',
                dueDate: '2026-01-25',
                status: 'PENDING',
            },
        ],
    },
];

// Mock Stipend History
export const mockStipendHistory: StipendHistory[] = [
    {
        id: 's1',
        userId: '1',
        previousAmount: 22000,
        newAmount: 25000,
        reason: 'Performance-based increment after 3 months',
        approvedById: '2',
        effectiveDate: '2026-02-01',
        createdAt: '2026-01-15T12:00:00Z',
    },
    {
        id: 's2',
        userId: '4',
        previousAmount: 25000,
        newAmount: 28000,
        reason: 'Exceptional performance in Q4 project delivery',
        approvedById: '2',
        effectiveDate: '2026-01-01',
        createdAt: '2025-12-20T10:00:00Z',
    },
    {
        id: 's3',
        userId: '2',
        previousAmount: 20000,
        newAmount: 22000,
        reason: 'Mid-internship review increment',
        approvedById: '2',
        effectiveDate: '2026-01-15',
        createdAt: '2026-01-10T09:00:00Z',
    },
];

// Mock Payroll Data
export const mockPayroll: Payroll[] = [
    { id: 'p1', userId: '1', month: 1, year: 2026, amount: 25000, status: 'PAID', processedDate: '2026-01-05', createdAt: '2026-01-01T00:00:00Z' },
    { id: 'p2', userId: '2', month: 1, year: 2026, amount: 22000, status: 'PAID', processedDate: '2026-01-05', createdAt: '2026-01-01T00:00:00Z' },
    { id: 'p3', userId: '3', month: 1, year: 2026, amount: 20000, status: 'PROCESSED', createdAt: '2026-01-01T00:00:00Z' },
    { id: 'p4', userId: '4', month: 1, year: 2026, amount: 28000, status: 'PAID', processedDate: '2026-01-05', createdAt: '2026-01-01T00:00:00Z' },
    { id: 'p5', userId: '6', month: 1, year: 2026, amount: 24000, status: 'PENDING', createdAt: '2026-01-01T00:00:00Z' },
    { id: 'p6', userId: '1', month: 12, year: 2025, amount: 22000, status: 'PAID', processedDate: '2025-12-05', createdAt: '2025-12-01T00:00:00Z' },
    { id: 'p7', userId: '2', month: 12, year: 2025, amount: 20000, status: 'PAID', processedDate: '2025-12-05', createdAt: '2025-12-01T00:00:00Z' },
    { id: 'p8', userId: '3', month: 12, year: 2025, amount: 20000, status: 'FAILED', remarks: 'Bank account validation failed', createdAt: '2025-12-01T00:00:00Z' },
];

// Helper function to get intern by ID
export function getInternById(id: string): User | undefined {
    return mockInterns.find(intern => intern.id === id);
}

// Helper function to get requests by user ID
export function getRequestsByUserId(userId: string): Request[] {
    return mockRequests.filter(req => req.createdById === userId);
}

// Helper function to get discussions by intern ID
export function getDiscussionsByInternId(internId: string): Discussion[] {
    return mockDiscussions.filter(disc => disc.internId === internId);
}

// Helper function to get payroll by user ID
export function getPayrollByUserId(userId: string): Payroll[] {
    return mockPayroll.filter(pay => pay.userId === userId);
}

// Helper function to get stipend history by user ID
export function getStipendHistoryByUserId(userId: string): StipendHistory[] {
    return mockStipendHistory.filter(stip => stip.userId === userId);
}

// Mock Extension History
export const mockExtensionHistory: ExtensionHistory[] = [
    {
        id: 'ext1',
        userId: '1', // John Doe
        previousEndDate: '2026-02-28',
        newEndDate: '2026-04-30',
        extensionDays: 61,
        reason: 'Project completion needed - extending for additional 2 months to complete ongoing development work',
        requestedById: '2', // HR
        createdAt: '2026-01-10T14:30:00Z',
    },
    {
        id: 'ext2',
        userId: '4', // Emily Wilson
        previousEndDate: '2025-12-31',
        newEndDate: '2026-02-28',
        extensionDays: 59,
        reason: 'Performance-based extension - excellent work on Q4 project delivery',
        requestedById: '2', // HR
        createdAt: '2025-12-15T10:00:00Z',
    },
];

// Helper function to get extension history by user ID
export function getExtensionHistoryByUserId(userId: string): ExtensionHistory[] {
    return mockExtensionHistory.filter(ext => ext.userId === userId);
}

// Helper function to calculate days until end date
export function getDaysUntilEnd(endDate: string): number {
    if (!endDate) return 999; // No end date = still active
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const end = new Date(endDate);
    end.setHours(0, 0, 0, 0);
    const diffTime = end.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Helper function to get intern expiry status (20-day threshold)
export function getInternExpiryStatus(endDate: string | undefined): InternExpiryStatus {
    if (!endDate) return 'ACTIVE';
    const daysRemaining = getDaysUntilEnd(endDate);

    if (daysRemaining < 0) return 'EXPIRED';
    if (daysRemaining <= 20) return 'EXPIRING_SOON';
    return 'ACTIVE';
}

// Helper function to get interns ending soon (default 20 days threshold)
export function getInternsEndingSoon(daysThreshold: number = 20): User[] {
    return mockInterns.filter(intern => {
        if (!intern.endDate || intern.status !== 'ACTIVE') return false;
        const daysRemaining = getDaysUntilEnd(intern.endDate);
        return daysRemaining >= 0 && daysRemaining <= daysThreshold;
    });
}

// Helper function to add extension (for mock implementation)
export function addExtension(extension: Omit<ExtensionHistory, 'id' | 'createdAt'>): ExtensionHistory {
    const newExtension: ExtensionHistory = {
        ...extension,
        id: `ext${mockExtensionHistory.length + 1}`,
        createdAt: new Date().toISOString(),
    };
    mockExtensionHistory.push(newExtension);

    // Update intern's end date
    const intern = mockInterns.find(i => i.id === extension.userId);
    if (intern) {
        intern.endDate = extension.newEndDate;
    }

    return newExtension;
}

// ============================================================
// Account Management Mock Data
// ============================================================

// Mock Accounts Data (all user accounts in the system)
export const mockAccounts: Account[] = [
    // Admin account (only one, not manageable)
    {
        id: 'acc-admin-1',
        email: 'admin@company.com',
        name: 'System Admin',
        password: 'admin123',
        role: 'ADMIN',
        status: 'ACTIVE',
        department: 'IT',
        createdAt: '2025-01-01T00:00:00Z',
        updatedAt: '2025-01-01T00:00:00Z',
    },
    // HR Accounts
    {
        id: 'acc-hr-1',
        email: 'priya.hr@company.com',
        name: 'Priya Sharma',
        password: 'hr123456',
        role: 'HR',
        status: 'ACTIVE',
        department: 'Human Resources',
        phone: '+91 9876543200',
        createdAt: '2025-02-15T10:00:00Z',
        updatedAt: '2025-02-15T10:00:00Z',
    },
    {
        id: 'acc-hr-2',
        email: 'rahul.hr@company.com',
        name: 'Rahul Verma',
        password: 'hr789012',
        role: 'HR',
        status: 'ACTIVE',
        department: 'Human Resources',
        phone: '+91 9876543201',
        createdAt: '2025-03-01T09:00:00Z',
        updatedAt: '2025-03-01T09:00:00Z',
    },
    // Manager Accounts
    {
        id: 'acc-mgr-1',
        email: 'ankit.manager@company.com',
        name: 'Ankit Patel',
        password: 'mgr123456',
        role: 'MANAGER',
        status: 'ACTIVE',
        department: 'Engineering',
        phone: '+91 9876543100',
        createdAt: '2025-01-20T11:00:00Z',
        updatedAt: '2025-01-20T11:00:00Z',
    },
    {
        id: 'acc-mgr-2',
        email: 'sneha.manager@company.com',
        name: 'Sneha Gupta',
        password: 'mgr789012',
        role: 'MANAGER',
        status: 'ACTIVE',
        department: 'Design',
        phone: '+91 9876543101',
        createdAt: '2025-02-01T14:00:00Z',
        updatedAt: '2025-02-01T14:00:00Z',
    },
    // Finance Accounts
    {
        id: 'acc-fin-1',
        email: 'vijay.finance@company.com',
        name: 'Vijay Kumar',
        password: 'fin123456',
        role: 'FINANCE',
        status: 'ACTIVE',
        department: 'Finance',
        phone: '+91 9876543300',
        createdAt: '2025-01-15T08:00:00Z',
        updatedAt: '2025-01-15T08:00:00Z',
    },
    // Intern Accounts (matching mockInterns data)
    {
        id: 'acc-int-1',
        email: 'john.doe@company.com',
        name: 'John Doe',
        password: 'intern123',
        role: 'INTERN',
        status: 'ACTIVE',
        department: 'Engineering',
        phone: '+91 9876543210',
        createdAt: '2025-11-01T00:00:00Z',
        updatedAt: '2025-11-01T00:00:00Z',
    },
    {
        id: 'acc-int-2',
        email: 'jane.smith@company.com',
        name: 'Jane Smith',
        password: 'intern456',
        role: 'INTERN',
        status: 'ACTIVE',
        department: 'Design',
        phone: '+91 9876543211',
        createdAt: '2025-10-15T00:00:00Z',
        updatedAt: '2025-10-15T00:00:00Z',
    },
    {
        id: 'acc-int-3',
        email: 'mike.johnson@company.com',
        name: 'Mike Johnson',
        password: 'intern789',
        role: 'INTERN',
        status: 'ACTIVE',
        department: 'Marketing',
        phone: '+91 9876543212',
        createdAt: '2025-12-01T00:00:00Z',
        updatedAt: '2025-12-01T00:00:00Z',
    },
    {
        id: 'acc-int-4',
        email: 'emily.wilson@company.com',
        name: 'Emily Wilson',
        password: 'intern101',
        role: 'INTERN',
        status: 'ACTIVE',
        department: 'Engineering',
        phone: '+91 9876543213',
        createdAt: '2025-09-01T00:00:00Z',
        updatedAt: '2025-09-01T00:00:00Z',
    },
    {
        id: 'acc-int-5',
        email: 'alex.kumar@company.com',
        name: 'Alex Kumar',
        password: 'intern202',
        role: 'INTERN',
        status: 'SUSPENDED', // Completed internship
        department: 'Product',
        phone: '+91 9876543214',
        createdAt: '2025-08-15T00:00:00Z',
        updatedAt: '2026-01-15T17:00:00Z',
    },
    {
        id: 'acc-int-6',
        email: 'sarah.lee@company.com',
        name: 'Sarah Lee',
        password: 'intern303',
        role: 'INTERN',
        status: 'ACTIVE',
        department: 'Engineering',
        phone: '+91 9876543215',
        createdAt: '2026-01-02T00:00:00Z',
        updatedAt: '2026-01-02T00:00:00Z',
    },
];

// Get all accounts (excluding admin)
export function getAllAccounts(): Account[] {
    return mockAccounts.filter(acc => acc.role !== 'ADMIN');
}

// Get accounts by role
export function getAccountsByRole(role: string): Account[] {
    if (role === 'all') return getAllAccounts();
    return mockAccounts.filter(acc => acc.role === role && acc.role !== 'ADMIN');
}

// Get account by ID
export function getAccountById(id: string): Account | undefined {
    return mockAccounts.find(acc => acc.id === id);
}

// Get account by email
export function getAccountByEmail(email: string): Account | undefined {
    return mockAccounts.find(acc => acc.email.toLowerCase() === email.toLowerCase());
}

// Create a new account
export function createAccount(accountData: Omit<Account, 'id' | 'createdAt' | 'updatedAt'>): Account {
    const newAccount: Account = {
        ...accountData,
        id: `acc-${accountData.role.toLowerCase()}-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    mockAccounts.push(newAccount);
    return newAccount;
}

// Update account password
export function updateAccountPassword(id: string, newPassword: string): boolean {
    const account = mockAccounts.find(acc => acc.id === id);
    if (account) {
        account.password = newPassword;
        account.updatedAt = new Date().toISOString();
        return true;
    }
    return false;
}

// Update account status
export function updateAccountStatus(id: string, status: AccountStatus): boolean {
    const account = mockAccounts.find(acc => acc.id === id);
    if (account && account.role !== 'ADMIN') {
        account.status = status;
        account.updatedAt = new Date().toISOString();
        return true;
    }
    return false;
}

// Delete account (actually removes from array since it's mock data)
export function deleteAccount(id: string): boolean {
    const index = mockAccounts.findIndex(acc => acc.id === id && acc.role !== 'ADMIN');
    if (index !== -1) {
        mockAccounts.splice(index, 1);
        return true;
    }
    return false;
}

// Check if email already exists
export function isEmailTaken(email: string): boolean {
    return mockAccounts.some(acc => acc.email.toLowerCase() === email.toLowerCase());
}
