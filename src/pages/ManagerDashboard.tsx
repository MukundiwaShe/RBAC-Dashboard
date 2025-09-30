import { Navbar } from '@/components/Navbar';
import { StatCard } from '@/components/StatCard';
import { Users, TrendingUp, FileText, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockUsers } from '@/contexts/AuthContext';
import { useAuth } from '@/contexts/AuthContext';

const ManagerDashboard = () => {
  const { user } = useAuth();
  
  // Filter team members based on the manager's team
  const teamMembers = mockUsers.filter(
    u => u.teamId === user?.teamId && u.role === 'user'
  );

  const teamReports = [
    { id: 1, title: 'Q1 Sales Report', status: 'Completed', date: '2025-01-15' },
    { id: 2, title: 'Team Performance Review', status: 'In Progress', date: '2025-01-20' },
    { id: 3, title: 'Budget Planning', status: 'Pending', date: '2025-01-25' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'default';
      case 'In Progress':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Manager Dashboard</h2>
          <p className="text-muted-foreground">Manage your team and view reports</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Team Members"
            value={teamMembers.length}
            icon={Users}
            description="Active team members"
          />
          <StatCard
            title="Reports"
            value={teamReports.length}
            icon={FileText}
            description="Total reports"
          />
          <StatCard
            title="Completed"
            value={teamReports.filter(r => r.status === 'Completed').length}
            icon={CheckCircle}
            description="Completed tasks"
          />
          <StatCard
            title="Performance"
            value="94%"
            icon={TrendingUp}
            description="Team performance"
            trend="+5% vs last month"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>
                Your direct reports and team members
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teamMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className="font-medium">{member.fullName}</TableCell>
                      <TableCell>{member.email}</TableCell>
                      <TableCell>
                        <Badge variant="default">Active</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Reports</CardTitle>
              <CardDescription>
                Team reports and documentation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teamReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.title}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(report.status)}>
                          {report.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{report.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ManagerDashboard;
