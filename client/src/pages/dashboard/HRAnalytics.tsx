import { DashboardLayout } from "@/components/DashboardLayout";
import { useHRStats } from "@/hooks/use-dashboard";
import { MetricCard } from "@/components/MetricCard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from "recharts";
import { Users, UserMinus, GraduationCap, Smile } from "lucide-react";

const satisfactionData = [
  { subject: 'Work-Life Balance', A: 8.5, fullMark: 10 },
  { subject: 'Salary', A: 7.2, fullMark: 10 },
  { subject: 'Career Growth', A: 8.0, fullMark: 10 },
  { subject: 'Management', A: 7.8, fullMark: 10 },
  { subject: 'Work Environment', A: 9.1, fullMark: 10 },
  { subject: 'Training', A: 8.5, fullMark: 10 },
  { subject: 'Recognition', A: 7.5, fullMark: 10 },
  { subject: 'Tools', A: 9.5, fullMark: 10 },
];

export default function HRAnalytics() {
  const { data: hrStats, isLoading } = useHRStats();

  if (isLoading || !hrStats) return <DashboardLayout><div>Loading...</div></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold">HR Analytics</h1>
          <p className="text-muted-foreground">Workforce health, satisfaction, and turnover metrics.</p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Employees"
            value="1,248"
            trend="+12 New"
            trendDirection="up"
            icon={Users}
          />
          <MetricCard
            title="Turnover Rate"
            value="4.2%"
            trend="-0.5%"
            trendDirection="up"
            description="Lower is better"
            icon={UserMinus}
          />
          <MetricCard
            title="Avg Training Hours"
            value="24h"
            trend="+3h"
            trendDirection="up"
            description="Per employee/quarter"
            icon={GraduationCap}
          />
          <MetricCard
            title="Satisfaction Score"
            value="8.4/10"
            trend="+0.2"
            trendDirection="up"
            description="Company-wide avg"
            icon={Smile}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Employee Satisfaction Radar */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Employee Satisfaction Dimensions</CardTitle>
              <CardDescription>Company-wide survey results across 8 key areas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={satisfactionData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 10]} />
                    <Radar
                      name="Score"
                      dataKey="A"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      fill="#8b5cf6"
                      fillOpacity={0.4}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Department Turnover */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Turnover by Department</CardTitle>
              <CardDescription>Annualized turnover rates (%)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart layout="vertical" data={hrStats}>
                    <XAxis type="number" domain={[0, 15]} unit="%" hide />
                    <YAxis dataKey="department" type="category" width={100} />
                    <Tooltip 
                      formatter={(val) => `${val}%`}
                      cursor={{fill: 'transparent'}}
                      contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '8px', border: '1px solid var(--border)' }}
                    />
                    <Bar dataKey="turnoverRate" fill="#ef4444" radius={[0, 4, 4, 0]}>
                      {
                        hrStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={Number(entry.turnoverRate) > 10 ? '#ef4444' : '#10b981'} />
                        ))
                      }
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

import { Cell } from "recharts";
