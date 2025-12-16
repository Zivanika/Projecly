import { useMemo } from 'react';
import type { Project } from '@/types';
import { useProjects } from '@/contexts/ProjectContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MoreHorizontal, 
  Pencil, 
  Trash2, 
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  onEdit: () => void;
}

const statusConfig = {
  active: { label: 'Active', icon: Clock, className: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  'ON_HOLD': { label: 'On Hold', icon: AlertCircle, className: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  completed: { label: 'Completed', icon: CheckCircle2, className: 'bg-green-500/10 text-green-400 border-green-500/20' },
};

const priorityConfig = {
  low: { label: 'Low', className: 'bg-teal-100/50 text-teal-700' },
  medium: { label: 'Medium', className: 'bg-amber-500/10 text-amber-600' },
  high: { label: 'High', className: 'bg-red-500/10 text-red-600' },
};

const ProjectCard = ({ project, onClick, onEdit }: ProjectCardProps) => {
  const { deleteProject, getProjectTasks } = useProjects();
  
  // Memoize tasks calculation to prevent unnecessary re-renders
  const tasks = useMemo(() => getProjectTasks(project.id), [getProjectTasks, project.id]);
  const completedTasks = useMemo(() => tasks.filter(t => t.status === 'DONE').length, [tasks]);
  
  const status = statusConfig[project.status as keyof typeof statusConfig] || statusConfig.active;
  const priority = priorityConfig[project.priority as keyof typeof priorityConfig] || priorityConfig.medium;
  const StatusIcon = status.icon;

  return (
    <div 
      className="group bg-white/80 backdrop-blur-xl border-2 border-teal-100/50 rounded-xl p-5 cursor-pointer transition-all duration-300 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-200/30 animate-scale-in"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <Badge className={cn("text-xs backdrop-blur-sm", status.className)}>
            <StatusIcon className="w-3 h-3 mr-1" />
            {status.label}
          </Badge>
          <Badge className={cn("text-xs backdrop-blur-sm", priority.className)}>
            {priority.label}
          </Badge>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button className="opacity-0 group-hover:opacity-100 h-8 w-8 bg-transparent hover:bg-emerald-50 text-teal-400 hover:text-emerald-500">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white/95 backdrop-blur-xl border-2 border-teal-100/50">
            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onEdit(); }} className="text-teal-900 focus:bg-emerald-50 focus:text-teal-900">
              <Pencil className="w-4 h-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-red-500 focus:text-red-500 focus:bg-red-50"
              onClick={(e) => { e.stopPropagation(); deleteProject(project.id); }}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <h3 className="font-semibold text-lg mb-2 text-teal-900 group-hover:text-emerald-500 transition-colors">
        {project.name}
      </h3>
      <p className="text-sm text-teal-600/70 line-clamp-2 mb-4">
        {project.description}
      </p>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-1 text-teal-600/70">
          <Calendar className="w-4 h-4" />
          {format(new Date(project.updatedAt), 'MMM d')}
        </div>
        <div className="text-teal-600/70">
          {completedTasks}/{tasks.length} tasks
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
