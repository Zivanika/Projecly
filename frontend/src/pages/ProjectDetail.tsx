import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProjects } from '@/contexts/ProjectContext';
import type { Task } from '../types/index';
import TaskBoard from '@/components/tasks/TaskBoard';
import TaskForm from '@/components/tasks/TaskForm';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Plus, Calendar, CheckCircle2, Clock, AlertCircle, ListChecks, Target } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const projectStatusMap = {
  ACTIVE: { text: 'Active', iconType: Clock, styling: 'bg-green-100 text-green-700 border-green-300' },
  'ON_HOLD': { text: 'On Hold', iconType: AlertCircle, styling: 'bg-amber-100 text-amber-700 border-amber-300' },
  COMPLETED: { text: 'Completed', iconType: CheckCircle2, styling: 'bg-slate-100 text-slate-700 border-slate-300' },
};

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { projects, getProjectTasks, fetchProjectTasks } = useProjects();
  const [showTaskDialog, setShowTaskDialog] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [initialStatus, setInitialStatus] = useState<Task['status']>('TODO');

  const currentProject = projects.find(p => p.id === id);
  const projectTasks = id ? getProjectTasks(id) : [];

  useEffect(() => {
    if (id) {
      fetchProjectTasks(id).catch(console.error);
    }
  }, [id, fetchProjectTasks]);

  if (!currentProject) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50 flex items-center justify-center">
        <div className="text-center relative z-10">
          <h1 className="text-2xl font-bold text-emerald-900 mb-4">Project not found</h1>
          <Button onClick={() => navigate('/projects')} className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-md">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return to Projects
          </Button>
        </div>
      </div>
    );
  }

  const projectStatus = projectStatusMap[currentProject.status];
  const ProjectIcon = projectStatus.iconType;
  const finishedCount = projectTasks.filter(t => t.status === 'DONE').length;
  const completionPercent = projectTasks.length > 0 ? (finishedCount / projectTasks.length) * 100 : 0;

  const openTaskCreator = (taskStatus: Task['status']) => {
    setInitialStatus(taskStatus);
    setTaskToEdit(null);
    setShowTaskDialog(true);
  };

  const openTaskEditor = (task: Task) => {
    setTaskToEdit(task);
    setShowTaskDialog(true);
  };

  const closeTaskDialog = () => {
    setShowTaskDialog(false);
    setTaskToEdit(null);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50">
      {/* Background decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-green-200/30 to-emerald-200/30 rounded-full blur-3xl" />
      
      <div className="p-6 lg:p-8 max-w-7xl mx-auto relative z-10">
        <div className="mb-8">
          <Button 
            className="mb-6 bg-white hover:bg-emerald-50 border border-emerald-200 text-emerald-900 shadow-sm"
            onClick={() => navigate('/projects')}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return to Projects
          </Button>

          {/* Project Header Card */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-emerald-200">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div className="flex-1 space-y-4">
                <div className="flex items-center flex-wrap gap-3">
                  <h1 className="text-3xl font-bold text-emerald-900">{currentProject.name}</h1>
                  <Badge className={cn("text-xs border", projectStatus.styling)}>
                    <ProjectIcon className="w-3 h-3 mr-1.5" />
                    {projectStatus.text}
                  </Badge>
                </div>
                
                <p className="text-emerald-700 leading-relaxed max-w-2xl">
                  {currentProject.description}
                </p>
                
                <div className="flex flex-wrap items-center gap-5 text-sm text-emerald-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Last updated {format(new Date(currentProject.updatedAt), 'MMM d, yyyy')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ListChecks className="w-4 h-4" />
                    <span>{finishedCount} of {projectTasks.length} tasks done</span>
                  </div>
                </div>

                {/* Progress Section */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-emerald-600" />
                      <span className="text-sm font-medium text-emerald-700">Project Progress</span>
                    </div>
                    <span className="text-sm font-bold text-emerald-900">{Math.round(completionPercent)}%</span>
                  </div>
                  <div className="h-3 bg-emerald-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full transition-all duration-700"
                      style={{ width: `${completionPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              <Button 
                onClick={() => openTaskCreator('TODO')} 
                className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-md hover:shadow-lg transition-all"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Task
              </Button>
            </div>
          </div>
        </div>

        <div className="animate-slide-up">
          <TaskBoard 
            projectId={currentProject.id}
            onAddTask={openTaskCreator}
            onEditTask={openTaskEditor}
          />
        </div>

        <TaskForm
          task={taskToEdit}
          projectId={currentProject.id}
          defaultStatus={initialStatus}
          open={showTaskDialog}
          onClose={closeTaskDialog}
        />
      </div>
    </div>
  );
};

export default ProjectDetail;