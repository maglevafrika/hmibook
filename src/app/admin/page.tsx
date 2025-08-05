
"use client";

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Dashboard } from '@/components/admin/dashboard';
import { BookingChart } from '@/components/admin/booking-chart';
import { useBookings } from '@/hooks/useBookings';
import { rooms, equipment } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Shield } from 'lucide-react';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const { bookings, loading, error } = useBookings();

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Rs@98712') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect password. Please try again.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen w-full flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold tracking-tight text-primary font-headline flex items-center gap-2"><Shield /> Admin Access</CardTitle>
                    <CardDescription>
                        Please enter the password to view the admin dashboard.
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handlePasswordSubmit}>
                    <CardContent className="space-y-4">
                        <Input 
                            type="password" 
                            placeholder="Password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        {authError && <p className="text-sm font-medium text-destructive">{authError}</p>}
                    </CardContent>
                    <CardContent>
                        <Button type="submit" className="w-full">
                            Unlock Dashboard
                        </Button>
                    </CardContent>
                </form>
            </Card>
        </main>
      </div>
    );
  }
  
  if (error) {
    return <div>Error loading bookings. Please try again later.</div>;
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto py-8 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl font-bold tracking-tight text-primary font-headline">Admin Dashboard</CardTitle>
                    <CardDescription>
                        Review booking analytics and manage all incoming requests.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="space-y-4">
                            <Skeleton className="h-72 w-full" />
                        </div>
                    ) : (
                        <BookingChart bookings={bookings} rooms={rooms} />
                    )}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="text-xl font-bold tracking-tight text-primary font-headline">Booking Requests</CardTitle>
                    <CardDescription>
                        Approve or reject incoming booking and equipment requests.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                       <div className="space-y-4">
                         <Skeleton className="h-12 w-full" />
                         <Skeleton className="h-48 w-full" />
                       </div>
                    ) : (
                      <Dashboard bookings={bookings} rooms={rooms} equipment={equipment} />
                    )}
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
