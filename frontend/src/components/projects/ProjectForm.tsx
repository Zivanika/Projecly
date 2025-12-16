import { useState, useEffect } from 'react';
import type { Project } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface ProjectFormProps {
  project?: Project | null;
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

const ProjectForm = ({ project, open, onClose, onSubmit }: ProjectFormProps) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<Project['status']>('ACTIVE');
  const [priority, setPriority] = useState<Project['priority']>('LOW');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (project) {
      setName(project.name);
      setDescription(project.description);
      setStatus(project.status);
      setPriority(project.priority);
    } else {
      setName('');
      setDescription('');
      setStatus('ACTIVE');
      setPriority('LOW');
    }
    setErrors({});
  }, [project, open]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Project name is required';
    if (name.trim().length > 100) newErrors.name = 'Name must be less than 100 characters';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (description.trim().length > 500) newErrors.description = 'Description must be less than 500 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    onSubmit({
      name: name.trim(),
      description: description.trim(),
      status,
      priority,
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-white/95 backdrop-blur-xl border-2 border-teal-100/50">
        <DialogHeader>
          <DialogTitle className="text-xl text-teal-900">
            {project ? 'Edit Project' : 'Create New Project'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-teal-900">Project Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter project name"
              className={cn(
                "bg-gradient-to-br from-emerald-50/90 to-teal-50/90 border-2 border-teal-100 text-teal-900 placeholder:text-teal-400/60 focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none",
                errors.name && 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
              )}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-teal-900">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your project"
              rows={3}
              className={cn(
                "bg-gradient-to-br from-emerald-50/50 to-teal-50/50 border-2 border-teal-100 text-teal-900 placeholder:text-teal-400/60 focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none",
                errors.description && 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
              )}
            />
            {errors.description && (
              <p className="text-sm text-red-500">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-teal-900">Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as Project['status'])}>
                <SelectTrigger className="bg-gradient-to-br from-emerald-50/50 to-teal-50/50 border-2 border-teal-100 text-teal-900 focus:border-emerald-300 focus:ring-4 focus:ring-emerald-200/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white/95 backdrop-blur-xl border-2 border-teal-100/50 text-teal-900">
                  <SelectItem value="ACTIVE" className="focus:bg-emerald-50 focus:text-teal-900">Active</SelectItem>
                  <SelectItem value="ON_HOLD" className="focus:bg-emerald-50 focus:text-teal-900">On Hold</SelectItem>
                  <SelectItem value="COMPLETED" className="focus:bg-emerald-50 focus:text-teal-900">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-teal-900">Priority</Label>
              <Select value={priority} onValueChange={(v) => setPriority(v as Project['priority'])}>
                <SelectTrigger className="bg-gradient-to-br from-emerald-50/50 to-teal-50/50 border-2 border-teal-100 text-teal-900 focus:border-emerald-300 focus:ring-4 focus:ring-emerald-200/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white/95 backdrop-blur-xl border-2 border-teal-100/50 text-teal-900">
                  <SelectItem value="LOW" className="focus:bg-emerald-50 focus:text-teal-900">Low</SelectItem>
                  <SelectItem value="MEDIUM" className="focus:bg-emerald-50 focus:text-teal-900">Medium</SelectItem>
                  <SelectItem value="HIGH" className="focus:bg-emerald-50 focus:text-teal-900">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" onClick={onClose} className="bg-white/80 hover:bg-white border-2 border-teal-100/50 text-teal-900 shadow-lg shadow-teal-200/30">
              Cancel
            </Button>
            <Button type="submit" className="bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 hover:from-emerald-600 hover:via-teal-600 hover:to-green-600 text-white shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:shadow-emerald-500/30">
              {project ? 'Save Changes' : 'Create Project'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectForm;
