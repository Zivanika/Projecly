import { useEffect } from "react";
import { useProjects } from "@/contexts/ProjectContext";
import { useAuth } from "@/contexts/AuthContext";
import { Card } from "@/components/ui/card";
import {
  FolderKanban,
  CheckCircle2,
  Clock,
  AlertCircle,
  TrendingUp,
  Activity,
  Target,
} from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const { projects, tasks, fetchProjectTasks, loading } = useProjects();

  useEffect(() => {
    if (projects.length > 0 && !loading) {
      projects.forEach((project) => {
        fetchProjectTasks(project.id).catch((error) => {
          console.error(
            `Error fetching tasks for project ${project.id}:`,
            error
          );
        });
      });
    }
  }, [projects, loading, fetchProjectTasks]);

  // Calculate key metrics
  const pendingTasks = tasks.filter((t) => t.status !== "DONE");
  const finishedTasks = tasks.filter((t) => t.status === "DONE");
  const criticalTasks = tasks.filter(
    (t) => t.priority === "HIGH" && t.status !== "DONE"
  );
  const progressRate =
    tasks.length > 0
      ? Math.round((finishedTasks.length / tasks.length) * 100)
      : 0;

  const dashboardMetrics = [
    {
      heading: "Total Projects",
      amount: projects.length,
      iconComponent: FolderKanban,
      textShade: "text-emerald-600",
      backgroundTint: "bg-emerald-100",
    },
    {
      heading: "Active Tasks",
      amount: pendingTasks.length,
      iconComponent: Clock,
      textShade: "text-teal-600",
      backgroundTint: "bg-teal-100",
    },
    {
      heading: "Completed",
      amount: finishedTasks.length,
      iconComponent: CheckCircle2,
      textShade: "text-green-600",
      backgroundTint: "bg-green-100",
    },
    {
      heading: "High Priority",
      amount: criticalTasks.length,
      iconComponent: AlertCircle,
      textShade: "text-red-600",
      backgroundTint: "bg-red-100",
    },
  ];

  const workflowCategories = [
    {
      name: "To Do",
      quantity: tasks.filter((t) => t.status === "TODO").length,
      barColor: "bg-slate-400",
    },
    {
      name: "In Progress",
      quantity: tasks.filter((t) => t.status === "IN_PROGRESS").length,
      barColor: "bg-teal-500",
    },
    {
      name: "Review",
      quantity: tasks.filter((t) => t.status === "REVIEW").length,
      barColor: "bg-amber-500",
    },
    {
      name: "Done",
      quantity: tasks.filter((t) => t.status === "DONE").length,
      barColor: "bg-emerald-500",
    },
  ];

  const updatedProjects = [...projects]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .slice(0, 5);

  const overallTaskCount = tasks.length || 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 p-8">
      <div className="max-w-7xl mx-auto relative space-y-8">
        <header className="space-y-3">
          <h1 className="text-4xl font-bold text-emerald-900 flex items-center gap-3">
            Welcome back, {user?.username}
          </h1>
          <p className="text-emerald-600 text-lg">
            Here's what's happening with your projects today.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dashboardMetrics.map((item, index) => {
            const IconComp = item.iconComponent;
            return (
              <Card
                key={index}
                className={`${item.backgroundTint} border-emerald-200 hover:scale-105 transition-transform shadow-sm`}
              >
                <div className="px-6 flex justify-start items-center gap-4">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`p-3 rounded-lg ${item.backgroundTint} border border-emerald-200`}
                    >
                      <IconComp className={`w-6 h-6 ${item.textShade}`} />
                    </div>
                  </div>
                  <div>
                    <p className="text-emerald-700 text-sm mb-1 font-medium">
                      {item.heading}
                    </p>
                    <p className="text-3xl font-bold text-emerald-900">
                      {item.amount}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <Card className="lg:col-span-3 bg-white/80 backdrop-blur-sm border-emerald-200 shadow-sm">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-emerald-900 mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-teal-600" />
                Task Distribution
              </h2>
              <div className="space-y-5">
                {workflowCategories.map((category, idx) => {
                  const widthPercent =
                    (category.quantity / overallTaskCount) * 100;
                  return (
                    <div key={idx}>
                      <div className="flex justify-between mb-2">
                        <span className="text-emerald-700 text-sm font-medium">
                          {category.name}
                        </span>
                        <span className="text-emerald-600 text-sm">
                          {category.quantity}
                        </span>
                      </div>
                      <div className="w-full bg-emerald-100 rounded-full h-2.5 overflow-hidden">
                        <div
                          className={`h-full ${category.barColor} transition-all duration-700 ease-out`}
                          style={{ width: `${widthPercent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          <Card className="lg:col-span-2 bg-white/80 backdrop-blur-sm border-emerald-200 shadow-sm">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-emerald-900 mb-6 flex items-center gap-2">
                <Target className="w-5 h-5 text-green-600" />
                Completion Rate
              </h2>
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="relative w-36 h-36">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="72"
                      cy="72"
                      r="60"
                      stroke="currentColor"
                      strokeWidth="10"
                      fill="none"
                      className="text-emerald-200"
                    />
                    <circle
                      cx="72"
                      cy="72"
                      r="60"
                      stroke="currentColor"
                      strokeWidth="10"
                      fill="none"
                      strokeDasharray={377}
                      strokeDashoffset={377 - (377 * progressRate) / 100}
                      className="text-teal-500 transition-all duration-1000 ease-out"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-emerald-900">
                      {progressRate}%
                    </span>
                  </div>
                </div>
                <p className="text-emerald-600 text-sm text-center">
                  {finishedTasks.length} out of {tasks.length} tasks completed
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Card className="bg-white/80 backdrop-blur-sm border-emerald-200 shadow-sm">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-emerald-900 mb-6">
              Recent Projects
            </h2>
            <div className="space-y-3">
              {updatedProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-emerald-50 hover:bg-emerald-100 transition-colors border border-emerald-200"
                >
                  <div className="flex items-center gap-3">
                    <FolderKanban className="w-5 h-5 text-teal-600" />
                    <span className="text-emerald-900 font-medium">
                      {proj.name}
                    </span>
                  </div>
                  <div>
                    {proj.status === "ACTIVE" && (
                      <span className="px-3 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full border border-green-300">
                        Active
                      </span>
                    )}
                    {proj.status === "ON_HOLD" && (
                      <span className="px-3 py-1 text-xs font-semibold bg-amber-100 text-amber-700 rounded-full border border-amber-300">
                        On Hold
                      </span>
                    )}
                    {proj.status === "COMPLETED" && (
                      <span className="px-3 py-1 text-xs font-semibold bg-slate-100 text-slate-700 rounded-full border border-slate-300">
                        Completed
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
