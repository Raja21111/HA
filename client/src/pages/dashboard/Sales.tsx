import { DashboardLayout } from "@/components/DashboardLayout";
import { useSalesMetrics } from "@/hooks/use-dashboard";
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
  Cell,
  LabelList
} from "recharts";
import { Filter, Users, DollarSign, Percent } from "lucide-react";

const COLORS = ['#94a3b8', '#64748b', '#475569', '#334155', '#1e293b'];

export default function Sales() {
  const { data: sales, isLoading } = useSalesMetrics();

  if (isLoading || !sales) return <DashboardLayout><div>Loading...</div></DashboardLayout>;

  const totalPipelineValue = sales.reduce((acc, curr) => acc + Number(curr.value), 0);
  const totalDeals = sales.reduce((acc, curr) => acc + curr.count, 0);

  const formatCurrency = (val: number) => 
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold">Sales Funnel & Performance</h1>
          <p className="text-muted-foreground">Pipeline health, conversion rates, and revenue forecasts.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard
            title="Total Pipeline Value"
            value={formatCurrency(totalPipelineValue)}
            trend="+15%"
            trendDirection="up"
            icon={DollarSign}
          />
          <MetricCard
            title="Active Deals"
            value={totalDeals.toString()}
            trend="142"
            description="Deals in progress"
            icon={Filter}
          />
          <MetricCard
            title="Win Rate"
            value="24.5%"
            trend="+2.1%"
            trendDirection="up"
            description="Last 30 days"
            icon={Percent}
          />
        </div>

        {/* Funnel Visualization */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Sales Conversion Funnel</CardTitle>
            <CardDescription>Volume and value at each stage of the sales process</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[500px] w-full flex flex-col items-center justify-center">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart
                    layout="vertical"
                    data={sales}
                    margin={{ top: 20, right: 30, left: 40, bottom: 5 }}
                 >
                   <XAxis type="number" hide />
                   <YAxis dataKey="stage" type="category" width={100} tick={{fontSize: 14, fontWeight: 500}} />
                   <Tooltip 
                     formatter={(value, name, props) => {
                       if (name === 'value') return formatCurrency(Number(value));
                       return value;
                     }}
                     contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '8px', border: '1px solid var(--border)' }}
                   />
                   <Bar dataKey="count" fill="#8884d8" barSize={40} radius={[0, 4, 4, 0]}>
                     {sales.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                     ))}
                     <LabelList dataKey="value" position="right" formatter={(val: number) => formatCurrency(val)} />
                     <LabelList dataKey="count" position="insideRight" fill="white" formatter={(val: number) => `${val} Deals`} />
                   </Bar>
                 </BarChart>
               </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
