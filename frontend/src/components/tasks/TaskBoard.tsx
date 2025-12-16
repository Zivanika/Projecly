import { useEffect } from 'react';
import type { Task } from '@/types';
import { useProjects } from '@/contexts/ProjectContext';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TaskBoardProps {
  projectId: string;
  onAddTask: (status: Task['status']) => void;
  onEditTask: (task: Task) => void;
}

const workflowStages: { status: Task['status']; title: string; accentColor: string }[] = [
  { status: 'TODO', title: 'To Do', accentColor: 'border-l-slate-400' },
  { status: 'IN_PROGRESS', title: 'In Progress', accentColor: 'border-l-teal-500' },
  { status: 'REVIEW', title: 'Review', accentColor: 'border-l-amber-500' },
  { status: 'DONE', title: 'Done', accentColor: 'border-l-emerald-500' },
];

const TaskBoard = ({ projectId, onAddTask, onEditTask }: TaskBoardProps) => {
  const { getProjectTasks, updateTask, fetchProjectTasks } = useProjects();
  const allTasks = getProjectTasks(projectId);

  useEffect(() => {
    if (projectId) {
      fetchProjectTasks(projectId).catch(console.error);
    }
  }, [projectId, fetchProjectTasks]);

  const initiateDrag = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const allowDrop = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleTaskDrop = (e: React.DragEvent, status: Task['status']) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    updateTask(taskId, { status });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {workflowStages.map((stage) => {
        const stageTasks = allTasks.filter((t) => t.status === stage.status);
        return (
          <div
            key={stage.status}
            className={cn(
              "bg-white/90 backdrop-blur-sm rounded-2xl p-5 min-h-[420px] hover:shadow-lg transition-shadow",
              stage.accentColor
            )}
            onDragOver={allowDrop}
            onDrop={(e) => handleTaskDrop(e, stage.status)}
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <h3 className="font-semibold text-emerald-900">{stage.title}</h3>
                <span className="text-xs text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full font-medium">
                  {stageTasks.length}
                </span>
              </div>
              <Button
                size="icon"
                className="h-8 w-8 bg-emerald-50 hover:bg-emerald-100 text-teal-600 hover:text-emerald-700 border border-emerald-200"
                onClick={() => onAddTask(stage.status)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-3">
              {stageTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={() => onEditTask(task)}
                  onDragStart={(e) => initiateDrag(e, task.id)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskBoard;