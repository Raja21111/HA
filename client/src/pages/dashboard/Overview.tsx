import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/hooks/use-auth";
import { useFinancials, useProjects } from "@/hooks/use-dashboard";
import { MetricCard } from "@/components/MetricCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
  AreaChart,
  Area
} from "recharts";
import { DollarSign, Activity, Users, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { format } from "date-fns";

const COLORS = ["#3b82f6", "#22c55e", "#ef4444", "#eab308"];

export default function Overview() {
  const { user } = useAuth();
  const { data: financials, isLoading: loadingFinancials } = useFinancials();
  const { data: projects, isLoading: loadingProjects } = useProjects();

  const isExec = user?.role === 'executive';

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  if (loadingFinancials || loadingProjects) {
    return <DashboardLayout><div>Loading...</div></DashboardLayout>;
  }

  // Calculate high-level stats
  const totalRevenue = financials?.reduce((acc, curr) => acc + Number(curr.revenue), 0) || 0;
  const totalProfit = financials?.reduce((acc, curr) => acc + (Number(curr.revenue) - Number(curr.expenses)), 0) || 0;
  
  const activeProjects = projects?.filter(p => p.status === 'active').length || 0;
  const delayedProjects = projects?.filter(p => p.status === 'delayed').length || 0;
  const completedProjects = projects?.filter(p => p.status === 'completed').length || 0;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Executive Overview</h1>
            <p className="text-muted-foreground mt-1">
              Welcome back, {user?.username}. Here's what's happening at HA Technologies today.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">Download Report</Button>
            <Button>View Real-time Data</Button>
          </div>
        </div>

        {/* Top Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Revenue (YTD)"
            value={formatCurrency(totalRevenue)}
            trend="+12.5%"
            trendDirection="up"
            description="vs last year"
            icon={DollarSign}
          />
          <MetricCard
            title="Net Profit Margin"
            value={`${((totalProfit / totalRevenue) * 100).toFixed(1)}%`}
            trend="+2.1%"
            trendDirection="up"
            description="Operational efficiency up"
            icon={Activity}
          />
          <MetricCard
            title="Active Projects"
            value={activeProjects.toString()}
            trend={delayedProjects > 0 ? `${delayedProjects} Delayed` : "All on track"}
            trendDirection={delayedProjects > 0 ? "down" : "up"}
            description="Current pipeline"
            icon={BriefcaseIcon}
          />
          <MetricCard
            title="Team Utilization"
            value="87%"
            trend="+5%"
            trendDirection="up"
            description="Optimal capacity reached"
            icon={Users}
          />
        </div>

        {/* Main Charts Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Trend - Area Chart */}
          <Card className="lg:col-span-2 shadow-lg hover:shadow-xl transition-all">
            <CardHeader>
              <CardTitle>Financial Performance</CardTitle>
              <CardDescription>Revenue vs Expenses vs Profit over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={financials}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="period" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis 
                      stroke="#888888" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false}
                      tickFormatter={(value) => `$${value/1000}k`}
                    />
                    <Tooltip 
                      formatter={(value) => formatCurrency(Number(value))}
                      contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '8px', border: '1px solid var(--border)' }}
                    />
                    <Legend />
                    <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRev)" />
                    <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" fillOpacity={1} fill="url(#colorExp)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Project Status - Pie Chart */}
          <Card className="shadow-lg hover:shadow-xl transition-all">
            <CardHeader>
              <CardTitle>Project Health</CardTitle>
              <CardDescription>Current status distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Active', value: activeProjects },
                        { name: 'Completed', value: completedProjects },
                        { name: 'Delayed', value: delayedProjects },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {[activeProjects, completedProjects, delayedProjects].map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-bold font-display">{projects?.length}</span>
                  <span className="text-xs text-muted-foreground uppercase">Projects</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project List / Gantt Stub */}
        <Card className="shadow-lg hover:shadow-xl transition-all">
          <CardHeader>
            <CardTitle>Active Projects Timeline & Status</CardTitle>
            <CardDescription>High priority deliverables for this quarter</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {projects?.slice(0, 5).map(project => (
                <div key={project.id} className="grid grid-cols-12 gap-4 items-center border-b border-border/50 last:border-0 pb-4 last:pb-0">
                  <div className="col-span-12 md:col-span-4">
                    <div className="font-semibold text-foreground">{project.name}</div>
                    <div className="text-sm text-muted-foreground">Manager: {project.manager}</div>
                  </div>
                  
                  {/* Status Indicator */}
                  <div className="col-span-6 md:col-span-2 flex items-center">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium capitalize",
                      project.status === 'active' && "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
                      project.status === 'completed' && "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
                      project.status === 'delayed' && "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
                      project.status === 'at-risk' && "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
                    )}>
                      {project.status}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="col-span-6 md:col-span-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full",
                          project.status === 'delayed' ? 'bg-red-500' : 'bg-primary'
                        )} 
                        style={{ width: `${project.progress}%` }} 
                      />
                    </div>
                  </div>

                  {/* Budget */}
                  <div className="col-span-12 md:col-span-2 text-right text-sm font-medium">
                    {formatCurrency(Number(project.actualSpend))} / {formatCurrency(Number(project.budget))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

function BriefcaseIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </svg>
  )
}
