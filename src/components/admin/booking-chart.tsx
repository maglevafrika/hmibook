
"use client"

import { useMemo } from 'react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import type { BookingRequest, Room } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface BookingChartProps {
  bookings: BookingRequest[];
  rooms: Room[];
}

export function BookingChart({ bookings, rooms }: BookingChartProps) {
  const chartData = useMemo(() => {
    const approvedBookings = bookings.filter(b => b.status === 'approved');
    const bookingCounts = approvedBookings.reduce((acc, booking) => {
      acc[booking.roomId] = (acc[booking.roomId] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return rooms
      .map(room => ({
        name: room.name,
        bookings: bookingCounts[room.id] || 0,
      }))
      .filter(data => data.bookings > 0)
      .sort((a, b) => b.bookings - a.bookings);
  }, [bookings, rooms]);

  if (chartData.length === 0) {
    return (
        <div className="flex items-center justify-center h-72">
            <p className="text-muted-foreground">No booking data available to display a chart.</p>
        </div>
    )
  }

  return (
    <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <XAxis dataKey="name" stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--foreground))" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    contentStyle={{
                        backgroundColor: 'hsl(var(--background))',
                        borderColor: 'hsl(var(--border))',
                        color: 'hsl(var(--foreground))',
                    }}
                />
                <Legend wrapperStyle={{fontSize: "0.875rem"}} />
                <Bar dataKey="bookings" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Total Bookings" />
            </BarChart>
        </ResponsiveContainer>
    </div>
  );
}
