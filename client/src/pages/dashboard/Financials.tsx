import { DashboardLayout } from "@/components/DashboardLayout";
import { useFinancials } from "@/hooks/use-dashboard";
import { MetricCard } from "@/components/MetricCard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
  ReferenceLine
} from "recharts";
import { DollarSign, TrendingDown, TrendingUp, CreditCard } from "lucide-react";

export default function Financials() {
  const { data: financials, isLoading } = useFinancials();

  if (isLoading || !financials) return <DashboardLayout><div>Loading...</div></DashboardLayout>;

  // Prepare data for stacked bar (Receivables)
  const receivablesData = financials.map(f => ({
    period: f.period,
    '0-30 Days': Number(f.receivables0to30),
    '31-60 Days': Number(f.receivables31to60),
    '61-90 Days': Number(f.receivables61to90),
    '90+ Days': Number(f.receivables90plus),
  }));

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold">Financial Analytics</h1>
          <p className="text-muted-foreground">Detailed breakdown of revenue, expenses, and cash flow.</p>
        </div>

        {/* Profit Margin Trends */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Profit Margin Trend</CardTitle>
            <CardDescription>Monthly profit margin percentage over the last 12 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={financials}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="period" />
                  <YAxis unit="%" domain={[0, 40]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '8px', border: '1px solid var(--border)' }}
                  />
                  <ReferenceLine y={20} label="Target (20%)" stroke="red" strokeDasharray="3 3" />
                  <Line 
                    type="monotone" 
                    dataKey="profitMargin" 
                    name="Profit Margin" 
                    stroke="#10b981" 
                    strokeWidth={3} 
                    dot={{ r: 4 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Receivables Aging - Stacked Bar */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Accounts Receivable Aging</CardTitle>
              <CardDescription>Outstanding invoices by age group</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={receivablesData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="period" />
                    <YAxis tickFormatter={(val) => `$${val/1000}k`} />
                    <Tooltip 
                      formatter={(val: number) => formatCurrency(val)}
                      cursor={{fill: 'transparent'}}
                      contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '8px', border: '1px solid var(--border)' }}
                    />
                    <Legend />
                    <Bar dataKey="0-30 Days" stackId="a" fill="#3b82f6" />
                    <Bar dataKey="31-60 Days" stackId="a" fill="#8b5cf6" />
                    <Bar dataKey="61-90 Days" stackId="a" fill="#f59e0b" />
                    <Bar dataKey="90+ Days" stackId="a" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Cash Flow vs Expenses */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Cash Flow Analysis</CardTitle>
              <CardDescription>Net cash flow vs operational expenses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={financials}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="period" />
                    <YAxis tickFormatter={(val) => `$${val/1000}k`} />
                    <Tooltip 
                      formatter={(val: number) => formatCurrency(val)}
                      contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '8px', border: '1px solid var(--border)' }}
                    />
                    <Legend />
                    <Bar dataKey="cashFlow" name="Net Cash Flow" fill="#10b981" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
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
