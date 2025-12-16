import type { Task } from '@/types';
import { useProjects } from '@/contexts/ProjectContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MoreHorizontal, 
  Pencil, 
  Trash2, 
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onEdit: () => void;
  onDragStart: (e: React.DragEvent) => void;
}

const priorityConfig = {
  LOW: { label: 'Low', className: 'bg-teal-100/50 text-teal-700' },
  MEDIUM: { label: 'Medium', className: 'bg-amber-500/10 text-amber-600' },
  HIGH: { label: 'High', className: 'bg-red-500/10 text-red-600' },
};

const TaskCard = ({ task, onEdit, onDragStart }: TaskCardProps) => {
  const { deleteTask, getTaskComments } = useProjects();
  const comments = getTaskComments(task.id);
  const priority = priorityConfig[task.priority as keyof typeof priorityConfig];

  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="group bg-slate-200 backdrop-blur-sm border-2 border-teal-100/50 rounded-lg p-3 cursor-move hover:border-emerald-300 hover:shadow-md hover:shadow-emerald-200/30 transition-all"
    >
      <div className="flex items-start justify-between mb-2">
        <Badge className={cn("text-xs", priority.className)}>
          {priority.label}
        </Badge>
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button className="opacity-0 group-hover:opacity-100 h-6 w-6 bg-transparent hover:bg-emerald-50 text-teal-400 hover:text-emerald-500">
              <MoreHorizontal className="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white/95 backdrop-blur-xl border-2 border-teal-100/50">
            <DropdownMenuItem onClick={onEdit} className="text-teal-900 focus:bg-emerald-50 focus:text-teal-900">
              <Pencil className="w-4 h-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-red-500 focus:text-red-500 focus:bg-red-50"
              onClick={() => deleteTask(task.id)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <h4 className="font-medium text-sm text-teal-900 mb-1 line-clamp-2">
        {task.title}
      </h4>
      
      {task.description && (
        <p className="text-xs text-teal-600/70 line-clamp-2 mb-2">
          {task.description}
        </p>
      )}

      {comments.length > 0 && (
        <div className="flex items-center gap-1 text-xs text-teal-600/70 mt-2">
          <MessageCircle className="w-3 h-3" />
          {comments.length}
        </div>
      )}
    </div>
  );
};

export default TaskCard;
