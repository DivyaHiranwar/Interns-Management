import { useState } from 'react';
import { format } from 'date-fns';
import { mockAttendance, calculateMonthlyStats } from '../../lib/mockAttendance';
import { mockInterns } from '../../lib/mockData';
import { AttendanceBadge } from '../../components/AttendanceBadge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';

export default function AttendanceOverview() {
    const [selectedMonth, setSelectedMonth] = useState(new Date());
    const [selectedIntern, setSelectedIntern] = useState<string>('');
    const [searchTerm, setSearchTerm] = useState('');

    // Get all interns
    const interns = mockInterns.filter((user) => user.role === 'INTERN');

    // Filter interns by search term
    const filteredInterns = interns.filter((intern) =>
        intern.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Get today's date string
    const todayStr = format(new Date(), 'yyyy-MM-dd');

    // Get today's attendance for overview
    const todayAttendance = mockAttendance.filter((record) => record.date === todayStr);

    // Calculate summary stats
    const todayInOffice = todayAttendance.filter((r) => r.locationType === 'OFFICE').length;
    const todayWFH = todayAttendance.filter((r) => r.locationType === 'HOME').length;
    const todayOnLeave = todayAttendance.filter((r) => r.locationType === 'LEAVE').length;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Attendance Overview</h1>
                <p className="text-muted-foreground">View and manage intern attendance</p>
            </div>

            {/* Info Banner */}
            <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                        <Info className="w-5 h-5 text-primary mt-0.5" />
                        <div className="flex-1">
                            <h3 className="text-sm font-semibold">Read-Only View</h3>
                            <p className="text-sm text-muted-foreground mt-1">
                                This is a view-only dashboard. Only interns can mark their own attendance. You can view current and historical attendance data for all interns.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Today's Summary */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Total Interns</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{interns.length}</div>
                    </CardContent>
                </Card>
                <Card className="border-green-200 bg-green-50 dark:bg-green-950/20 dark:border-green-900">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-green-700 dark:text-green-400">🏢 In Office Today</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-900 dark:text-green-300">{todayInOffice}</div>
                    </CardContent>
                </Card>
                <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950/20 dark:border-blue-900">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-blue-700 dark:text-blue-400">🏠 Work From Home</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-900 dark:text-blue-300">{todayWFH}</div>
                    </CardContent>
                </Card>
                <Card className="border-red-200 bg-red-50 dark:bg-red-950/20 dark:border-red-900">
                    <CardHeader className="pb-2">
                        <CardDescription className="text-red-700 dark:text-red-400">🌴 On Leave</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-900 dark:text-red-300">{todayOnLeave}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="p-4">
                    <div className="grid gap-4 md:grid-cols-3">
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Search Intern
                            </label>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search by name..."
                                className="w-full border rounded-md px-3 py-2 bg-background"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Month/Year
                            </label>
                            <input
                                type="month"
                                value={format(selectedMonth, 'yyyy-MM')}
                                onChange={(e) => setSelectedMonth(new Date(e.target.value))}
                                className="w-full border rounded-md px-3 py-2 bg-background"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">
                                Filter by Intern
                            </label>
                            <select
                                value={selectedIntern}
                                onChange={(e) => setSelectedIntern(e.target.value)}
                                className="w-full border rounded-md px-3 py-2 bg-background"
                            >
                                <option value="">All Interns</option>
                                {interns.map((intern) => (
                                    <option key={intern.id} value={intern.id}>
                                        {intern.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Attendance Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Attendance Records</CardTitle>
                    <CardDescription>Current month attendance for all interns</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="border-b">
                                <tr className="bg-muted/50">
                                    <th className="text-left px-6 py-3 text-sm font-semibold">
                                        Intern Name
                                    </th>
                                    <th className="text-left px-6 py-3 text-sm font-semibold">
                                        Department
                                    </th>
                                    <th className="text-center px-6 py-3 text-sm font-semibold">
                                        Today's Status
                                    </th>
                                    <th className="text-center px-6 py-3 text-sm font-semibold">
                                        Office Days
                                    </th>
                                    <th className="text-center px-6 py-3 text-sm font-semibold">
                                        WFH Days
                                    </th>
                                    <th className="text-center px-6 py-3 text-sm font-semibold">
                                        Leave Days
                                    </th>
                                    <th className="text-center px-6 py-3 text-sm font-semibold">
                                        Total Days
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {filteredInterns
                                    .filter((intern) => !selectedIntern || intern.id === selectedIntern)
                                    .map((intern) => {
                                        const monthStats = calculateMonthlyStats(
                                            intern.id,
                                            selectedMonth.getMonth() + 1,
                                            selectedMonth.getFullYear()
                                        );

                                        const todayRecord = todayAttendance.find(
                                            (r) => r.userId === intern.id
                                        );

                                        return (
                                            <tr key={intern.id} className="hover:bg-muted/50">
                                                <td className="px-6 py-4">
                                                    <div className="font-medium">
                                                        {intern.name}
                                                    </div>
                                                    <div className="text-sm text-muted-foreground">{intern.email}</div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    {intern.department || 'N/A'}
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    {todayRecord ? (
                                                        <AttendanceBadge
                                                            locationType={todayRecord.locationType}
                                                            size="sm"
                                                        />
                                                    ) : (
                                                        <span className="text-muted-foreground text-sm">Not marked</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-center font-medium text-green-700 dark:text-green-400">
                                                    {monthStats.officeDays}
                                                </td>
                                                <td className="px-6 py-4 text-center font-medium text-blue-700 dark:text-blue-400">
                                                    {monthStats.homeDays}
                                                </td>
                                                <td className="px-6 py-4 text-center font-medium text-red-700 dark:text-red-400">
                                                    {monthStats.leaveDays}
                                                </td>
                                                <td className="px-6 py-4 text-center font-semibold">
                                                    {monthStats.totalWorkingDays}
                                                </td>
                                            </tr>
                                        );
                                    })}
                            </tbody>
                        </table>

                        {filteredInterns.filter((intern) => !selectedIntern || intern.id === selectedIntern)
                            .length === 0 && (
                                <div className="text-center py-12 text-muted-foreground">
                                    No interns found matching your search criteria
                                </div>
                            )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
