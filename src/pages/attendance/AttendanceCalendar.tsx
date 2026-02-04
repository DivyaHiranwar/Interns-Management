import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import 'react-day-picker/style.css';
import type { AttendanceRecord } from '../../types';
import { mockAttendance, calculateMonthlyStats, isWeekend } from '../../lib/mockAttendance';
import { AttendanceStats } from '../../components/AttendanceStats';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AttendanceCalendar() {
    const [currentMonth, setCurrentMonth] = useState<Date>(new Date());

    // Get attendance records for all employees
    const attendanceMap = new Map<string, AttendanceRecord>();
    mockAttendance.forEach((record) => {
        attendanceMap.set(record.date, record);
    });

    // Get monthly stats for all employees
    const monthStats = calculateMonthlyStats(
        null,
        currentMonth.getMonth() + 1,
        currentMonth.getFullYear()
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold">Attendance Overview</h1>
                <p className="text-muted-foreground">
                    View attendance records for all employees
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Calendar Section */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>
                                {format(currentMonth, 'MMMM yyyy')}
                            </CardTitle>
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
                        <div className="mb-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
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
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-purple-100 dark:bg-purple-900/30 border-2 border-purple-400 dark:border-purple-700 rounded" />
                                <span>Holiday</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-muted border-2 border-muted-foreground/20 rounded opacity-50" />
                                <span>Weekend</span>
                            </div>
                        </div>

                        <DayPicker
                            mode="single"
                            month={currentMonth}
                            onMonthChange={setCurrentMonth}
                            disabled={(date) => isWeekend(date)}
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
                                holiday: (date) => {
                                    const dateStr = format(date, 'yyyy-MM-dd');
                                    const attendance = attendanceMap.get(dateStr);
                                    return attendance?.locationType === 'HOLIDAY';
                                },
                            }}
                            modifiersClassNames={{
                                office: 'bg-green-100 dark:bg-green-900/30 border-2 border-green-400 dark:border-green-700',
                                home: 'bg-blue-100 dark:bg-blue-900/30 border-2 border-blue-400 dark:border-blue-700',
                                leave: 'bg-red-100 dark:bg-red-900/30 border-2 border-red-400 dark:border-red-700',
                                holiday: 'bg-purple-100 dark:bg-purple-900/30 border-2 border-purple-400 dark:border-purple-700',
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
        </div>
    );
}
