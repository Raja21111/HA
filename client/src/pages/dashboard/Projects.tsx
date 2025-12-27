import { DashboardLayout } from "@/components/DashboardLayout";
import { useProjects } from "@/hooks/use-dashboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { format } from "date-fns";

export default function Projects() {
  const { data: projects, isLoading } = useProjects();

  if (isLoading || !projects) return <DashboardLayout><div>Loading...</div></DashboardLayout>;

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold">Project Portfolio</h1>
          <p className="text-muted-foreground">Comprehensive view of all ongoing initiatives.</p>
        </div>

        {/* Project Heatmap / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="group hover:shadow-xl transition-all duration-300 border-t-4"
              style={{ 
                borderTopColor: 
                  project.status === 'active' ? '#3b82f6' : 
                  project.status === 'completed' ? '#22c55e' : 
                  project.status === 'delayed' ? '#ef4444' : '#eab308'
              }}
            >
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <Badge 
                    variant="secondary" 
                    className={cn(
                      "mb-2 uppercase tracking-widest text-[10px]",
                      project.status === 'active' && "text-blue-600 bg-blue-100",
                      project.status === 'completed' && "text-green-600 bg-green-100",
                      project.status === 'delayed' && "text-red-600 bg-red-100",
                      project.status === 'at-risk' && "text-yellow-600 bg-yellow-100"
                    )}
                  >
                    {project.status}
                  </Badge>
                  {project.riskScore > 50 && (
                    <div className="flex items-center text-red-500 text-xs font-bold">
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      Risk: {project.riskScore}%
                    </div>
                  )}
                </div>
                <CardTitle className="text-lg leading-tight">{project.name}</CardTitle>
                <CardDescription className="text-xs">Manager: {project.manager}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Progress */}
                  <div>
                    <div className="flex justify-between text-xs mb-1.5 text-muted-foreground">
                      <span>Completion</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-1000",
                          project.status === 'delayed' ? 'bg-red-500' : 'bg-primary'
                        )} 
                        style={{ width: `${project.progress}%` }} 
                      />
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex flex-col">
                      <span className="text-muted-foreground text-xs">Budget Usage</span>
                      <span className="font-semibold">
                        {Math.round((Number(project.actualSpend) / Number(project.budget)) * 100)}%
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-muted-foreground text-xs">Team Size</span>
                      <span className="font-semibold flex items-center">
                        <UsersIcon className="h-3 w-3 mr-1" />
                        {project.teamSize} Members
                      </span>
                    </div>
                    <div className="flex flex-col col-span-2">
                      <span className="text-muted-foreground text-xs">Timeline</span>
                      <span className="font-medium flex items-center text-xs mt-1">
                        <Calendar className="h-3 w-3 mr-1.5 opacity-70" />
                        {project.startDate ? format(new Date(project.startDate), 'MMM d') : 'TBD'} 
                        {' → '} 
                        {project.endDate ? format(new Date(project.endDate), 'MMM d, yyyy') : 'TBD'}
                      </span>
                    </div>
                  </div>

                  {/* Team Avatars (Mock) */}
                  <div className="flex -space-x-2 pt-2">
                    {[...Array(Math.min(4, project.teamSize || 0))].map((_, i) => (
                      <Avatar key={i} className="h-6 w-6 border-2 border-background">
                        <AvatarFallback className="text-[10px] bg-secondary text-secondary-foreground">
                          M{i+1}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                    {(project.teamSize || 0) > 4 && (
                      <div className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-[10px] border-2 border-background font-medium">
                        +{project.teamSize! - 4}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

function UsersIcon(props: any) {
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
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
