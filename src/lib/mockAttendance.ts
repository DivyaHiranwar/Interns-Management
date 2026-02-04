import type { AttendanceRecord, WorkLocationType } from '../types';

// Helper function to check if a date is a weekend (Saturday or Sunday)
export const isWeekend = (date: Date): boolean => {
    const day = date.getDay();
    return day === 0 || day === 6; // 0 = Sunday, 6 = Saturday
};

// Sample public holidays (can be expanded or made dynamic)
const publicHolidays2026 = [
    '2026-01-26', // Republic Day
    '2026-03-10', // Holi
    '2026-04-14', // Ambedkar Jayanti
    '2026-05-01', // May Day
    '2026-08-15', // Independence Day
    '2026-10-02', // Gandhi Jayanti
    '2026-11-04', // Diwali
    '2026-12-25', // Christmas
];

// Generate attendance records for the past 3 months
const generateAttendanceData = (): AttendanceRecord[] => {
    const records: AttendanceRecord[] = [];
    const today = new Date();
    const employees = [
        '1', // John Doe
        '2', // Jane Smith
        '3', // Mike Johnson
    ];

    // Generate data for the past 90 days
    for (let daysAgo = 90; daysAgo >= 0; daysAgo--) {
        const date = new Date(today);
        date.setDate(date.getDate() - daysAgo);
        const dateStr = date.toISOString().split('T')[0];

        // Skip weekends - they are not working days
        if (isWeekend(date)) continue;

        employees.forEach((userId: string) => {
            // Check if it's a public holiday
            if (publicHolidays2026.includes(dateStr)) {
                records.push({
                    id: `att-${userId}-${dateStr}`,
                    userId,
                    date: dateStr,
                    locationType: 'HOLIDAY',
                    notes: 'Public Holiday',
                    createdAt: dateStr,
                    updatedAt: dateStr,
                });
                return; // Skip to next employee
            }

            // Random pattern: 55% office, 30% home, 10% leave, 5% additional holidays
            const random = Math.random();
            let locationType: WorkLocationType;

            if (random < 0.55) {
                locationType = 'OFFICE';
            } else if (random < 0.85) {
                locationType = 'HOME';
            } else if (random < 0.95) {
                locationType = 'LEAVE';
            } else {
                locationType = 'HOLIDAY';
            }

            records.push({
                id: `att-${userId}-${dateStr}`,
                userId,
                date: dateStr,
                locationType,
                notes: locationType === 'LEAVE' ? 'Personal work' :
                    locationType === 'HOLIDAY' ? 'Company Holiday' : undefined,
                createdAt: dateStr,
                updatedAt: dateStr,
            });
        });
    }

    return records;
};

export const mockAttendance = generateAttendanceData();

// Helper function to get attendance for a specific user and date range
export const getAttendanceByUserAndDateRange = (
    userId: string,
    startDate: string,
    endDate: string
): AttendanceRecord[] => {
    return mockAttendance.filter(
        (record) =>
            record.userId === userId &&
            record.date >= startDate &&
            record.date <= endDate
    );
};

// Helper function to get attendance for a specific date
export const getAttendanceByDate = (date: string): AttendanceRecord[] => {
    return mockAttendance.filter((record) => record.date === date);
};

// Helper function to count working days in a month (excluding weekends)
export const getWorkingDaysInMonth = (month: number, year: number): number => {
    const daysInMonth = new Date(year, month, 0).getDate();
    let workingDays = 0;

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month - 1, day);
        if (!isWeekend(date)) {
            workingDays++;
        }
    }

    return workingDays;
};

// Helper function to calculate monthly stats
export const calculateMonthlyStats = (
    userId: string | null,
    month: number,
    year: number
) => {
    const records = mockAttendance.filter((record) => {
        const recordDate = new Date(record.date);
        const monthMatch = recordDate.getMonth() + 1 === month &&
            recordDate.getFullYear() === year;
        if (userId === null) {
            return monthMatch;
        }
        return record.userId === userId && monthMatch;
    });

    const officeDays = records.filter((r) => r.locationType === 'OFFICE').length;
    const homeDays = records.filter((r) => r.locationType === 'HOME').length;
    const leaveDays = records.filter((r) => r.locationType === 'LEAVE').length;
    const holidayDays = records.filter((r) => r.locationType === 'HOLIDAY').length;

    // Total working days = days with attendance marked (excludes weekends automatically)
    const totalWorkingDays = getWorkingDaysInMonth(month, year);

    return {
        month,
        year,
        officeDays,
        homeDays,
        leaveDays,
        holidayDays,
        totalWorkingDays,
    };
};
