import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import 'react-day-picker/style.css';
import type { WorkLocationType, AttendanceRecord } from '../../types';
import { mockAttendance, calculateMonthlyStats } from '../../lib/mockAttendance';
import { AttendanceBadge } from '../../components/AttendanceBadge';
import { AttendanceStats } from '../../components/AttendanceStats';
import { useAuth } from '../../hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AttendanceCalendar() {
    const { user } = useAuth();
    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
    const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
    const [showModal, setShowModal] = useState(false);
    const [selectedLocationType, setSelectedLocationType] = useState<WorkLocationType>('OFFICE');
    const [notes, setNotes] = useState('');

    // Mock current user ID (in production, get from auth context)
    const currentUserId = '1';

    // Get attendance records for current user
    const userAttendance = mockAttendance.filter((record) => record.userId === currentUserId);

    // Get attendance map for the calendar
    const attendanceMap = new Map<string, AttendanceRecord>();
    userAttendance.forEach((record) => {
        attendanceMap.set(record.date, record);
    });

    // Get monthly stats
    const monthStats = calculateMonthlyStats(
        currentUserId,
        currentMonth.getMonth() + 1,
        currentMonth.getFullYear()
    );

    const handleDayClick = (date: Date | undefined) => {
        if (!date) return;

        // Only interns can mark attendance
        if (user?.role !== 'INTERN') {
            return; // Do nothing for HR/Manager
        }

        // Don't allow future dates
        if (date > new Date()) {
            alert('Cannot mark attendance for future dates');
            return;
        }

        setSelectedDate(date);
        const dateStr = format(date, 'yyyy-MM-dd');
        const existing = attendanceMap.get(dateStr);

        if (existing) {
            setSelectedLocationType(existing.locationType);
            setNotes(existing.notes || '');
        } else {
            setSelectedLocationType('OFFICE');
            setNotes('');
        }

        setShowModal(true);
    };

    const handleSave = () => {
        if (!selectedDate) return;

        const dateStr = format(selectedDate, 'yyyy-MM-dd');

        // In production, this would call an API
        console.log('Saving attendance:', {
            date: dateStr,
            locationType: selectedLocationType,
            notes,
        });

        alert(`Attendance marked as ${selectedLocationType} for ${format(selectedDate, 'MMMM d, yyyy')}`);
        setShowModal(false);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">
                    {user?.role === 'INTERN' ? 'My Attendance' : 'Attendance Calendar'}
                </h1>
                <p className="text-muted-foreground">
                    {user?.role === 'INTERN'
                        ? 'Mark your daily work location'
                        : 'View attendance records (Read-only)'}
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Calendar Section */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <CardTitle>
                                    {format(currentMonth, 'MMMM yyyy')}
                                </CardTitle>
                                {user?.role !== 'INTERN' && (
                                    <span className="px-2 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-md">
                                        View Only
                                    </span>
                                )}
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => {
                                        const newMonth = new Date(currentMonth);
                                        newMonth.setMonth(newMonth.getMonth() - 1);
                                        setCurrentMonth(newMonth);
                                    }}
                                    className="px-3 py-1 border rounded-md hover:bg-accent"
                                >
                                    Previous
                                </button>
                                <button
                                    onClick={() => {
                                        const newMonth = new Date(currentMonth);
                                        newMonth.setMonth(newMonth.getMonth() + 1);
                                        setCurrentMonth(newMonth);
                                    }}
                                    className="px-3 py-1 border rounded-md hover:bg-accent"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="mb-4 flex gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-green-100 dark:bg-green-900/30 border-2 border-green-400 dark:border-green-700 rounded" />
                                <span>Office</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-400 dark:border-blue-700 rounded" />
                                <span>Home</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-red-100 dark:bg-red-900/30 border-2 border-red-400 dark:border-red-700 rounded" />
                                <span>Leave</span>
                            </div>
                        </div>

                        <DayPicker
                            mode="single"
                            selected={selectedDate}
                            onDayClick={handleDayClick}
                            month={currentMonth}
                            onMonthChange={setCurrentMonth}
                            modifiers={{
                                office: (date) => {
                                    const dateStr = format(date, 'yyyy-MM-dd');
                                    const attendance = attendanceMap.get(dateStr);
                                    return attendance?.locationType === 'OFFICE';
                                },
                                home: (date) => {
                                    const dateStr = format(date, 'yyyy-MM-dd');
                                    const attendance = attendanceMap.get(dateStr);
                                    return attendance?.locationType === 'HOME';
                                },
                                leave: (date) => {
                                    const dateStr = format(date, 'yyyy-MM-dd');
                                    const attendance = attendanceMap.get(dateStr);
                                    return attendance?.locationType === 'LEAVE';
                                },
                            }}
                            modifiersClassNames={{
                                office: 'bg-green-100 dark:bg-green-900/30 border-2 border-green-400 dark:border-green-700',
                                home: 'bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-400 dark:border-blue-700',
                                leave: 'bg-red-100 dark:bg-red-900/30 border-2 border-red-400 dark:border-red-700',
                            }}
                            className="w-full"
                        />
                    </CardContent>
                </Card>

                {/* Stats Section */}
                <div className="lg:col-span-1">
                    <AttendanceStats stats={monthStats} />
                </div>
            </div>

            {/* Modal for marking attendance */}
            {showModal && selectedDate && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <Card className="max-w-md w-full mx-4">
                        <CardHeader>
                            <CardTitle>
                                Mark Attendance - {format(selectedDate, 'MMMM d, yyyy')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Work Location
                                </label>
                                <div className="space-y-2">
                                    {(['OFFICE', 'HOME', 'LEAVE'] as WorkLocationType[]).map((type) => (
                                        <label
                                            key={type}
                                            className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-accent"
                                        >
                                            <input
                                                type="radio"
                                                name="locationType"
                                                value={type}
                                                checked={selectedLocationType === type}
                                                onChange={(e) =>
                                                    setSelectedLocationType(e.target.value as WorkLocationType)
                                                }
                                                className="w-4 h-4"
                                            />
                                            <AttendanceBadge locationType={type} size="sm" />
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Notes (Optional)
                                </label>
                                <textarea
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    className="w-full border rounded-md p-2 h-20 bg-background"
                                    placeholder="Add any additional notes..."
                                />
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button
                                    onClick={handleSave}
                                    className="flex-1 bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90"
                                >
                                    Save
                                </button>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 border py-2 px-4 rounded-md hover:bg-accent"
                                >
                                    Cancel
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
