import { Navbar } from '@/components/Navbar';
import { StatCard } from '@/components/StatCard';
import { User, Mail, Building, Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { Separator } from '@/components/ui/separator';

const UserDashboard = () => {
  const { user } = useAuth();

  const recentActivity = [
    { id: 1, action: 'Logged in to the system', date: '2025-01-30 09:15 AM' },
    { id: 2, action: 'Updated profile information', date: '2025-01-28 02:30 PM' },
    { id: 3, action: 'Viewed company policies', date: '2025-01-25 11:45 AM' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">User Dashboard</h2>
          <p className="text-muted-foreground">View your profile and account information</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Account Status"
            value="Active"
            icon={User}
            description="Your account is active"
          />
          <StatCard
            title="Department"
            value={user?.department?.split(' ')[0] || 'N/A'}
            icon={Building}
            description={user?.department || 'Not assigned'}
          />
          <StatCard
            title="Messages"
            value={3}
            icon={Mail}
            description="Unread messages"
          />
          <StatCard
            title="Member Since"
            value="2024"
            icon={Calendar}
            description="Account created"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>
                Your personal and professional details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                  <p className="text-lg font-semibold text-foreground mt-1">{user?.fullName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Username</label>
                  <p className="text-lg font-semibold text-foreground mt-1">@{user?.username}</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                  <p className="text-lg font-semibold text-foreground mt-1">{user?.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Department</label>
                  <p className="text-lg font-semibold text-foreground mt-1">{user?.department || 'Not assigned'}</p>
                </div>
              </div>

              <Separator />

              <div>
                <label className="text-sm font-medium text-muted-foreground">Role</label>
                <p className="text-lg font-semibold text-foreground mt-1 capitalize">{user?.role}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  You have standard user access to the system
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Your latest actions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="border-l-2 border-primary pl-4 py-2">
                    <p className="text-sm font-medium text-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.date}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
