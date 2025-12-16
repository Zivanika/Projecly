import { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useProjects } from "@/contexts/ProjectContext";
import type { Project } from "../types/index";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectForm from "@/components/projects/ProjectForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search, FolderKanban } from "lucide-react";

const Projects = () => {
  const navigate = useNavigate();
  const { projects, addProject, updateProject } = useProjects();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // Memoize filtered projects to prevent unnecessary recalculations
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.description.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || project.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [projects, search, statusFilter]);

  const handleSubmit = useCallback(async (
    data: Omit<Project, "id" | "createdAt" | "updatedAt">
  ) => {
    try {
      if (editingProject) {
        await updateProject(editingProject.id, data);
      } else {
        await addProject(data);
      }
      setEditingProject(null);
      setFormOpen(false);
    } catch (error) {
      // Error handling is done in the context
      console.log('error', error);
    }
  }, [editingProject, updateProject, addProject]);

  const handleEdit = useCallback((project: Project) => {
    setEditingProject(project);
    setFormOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    setFormOpen(false);
    setEditingProject(null);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-green-50">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-green-200/30 to-emerald-200/30 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial from-teal-200/20 via-emerald-200/10 to-transparent rounded-full blur-2xl" />
      
      <div className="p-6 lg:p-8 max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="animate-fade-in">
            <h1 className="text-3xl font-bold text-teal-900 mb-1">Projects</h1>
            <p className="text-teal-600/70">
              Manage and track all your projects in one place.
            </p>
          </div>
        <Button
          onClick={() => setFormOpen(true)}
          className="animate-fade-in bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 hover:from-emerald-600 hover:via-teal-600 hover:to-green-600 text-white shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:shadow-emerald-500/30"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6 animate-slide-up">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-400/60" />
          <Input
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 border-2 border-teal-100 text-teal-900 placeholder:text-teal-400/60 focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none transition-all"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-[160px] bg-gradient-to-br from-emerald-50/50 to-teal-50/50 border-2 border-teal-100 text-teal-900 focus:border-emerald-300 focus:ring-4 focus:ring-emerald-200/30">
            <SelectValue placeholder="Filter status" />
          </SelectTrigger>
          <SelectContent className="bg-white/95 backdrop-blur-xl border-2 border-teal-100/50 text-teal-900">
            <SelectItem
              value="all"
              className="focus:bg-emerald-50 focus:text-teal-900"
            >
              All Status
            </SelectItem>
            <SelectItem
              value="ACTIVE"
              className="focus:bg-emerald-50 focus:text-teal-900"
            >
              Active
            </SelectItem>
            <SelectItem
              value="ON_HOLD"
              className="focus:bg-emerald-50 focus:text-teal-900"
            >
              On Hold
            </SelectItem>
            <SelectItem
              value="COMPLETED"
              className="focus:bg-emerald-50 focus:text-teal-900"
            >
              Completed
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 animate-fade-in">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
            <FolderKanban className="w-8 h-8 text-emerald-400" />
          </div>
          <h3 className="text-lg font-medium text-teal-900 mb-2">
            No projects found
          </h3>
          <p className="text-teal-600/70 mb-4">
            {search || statusFilter !== "all"
              ? "Try adjusting your filters"
              : "Create your first project to get started"}
          </p>
          {!search && statusFilter === "all" && (
            <Button
              onClick={() => setFormOpen(true)}
              className="bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 hover:from-emerald-600 hover:via-teal-600 hover:to-green-600 text-white shadow-lg shadow-emerald-500/20"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Project
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => navigate(`/projects/${project.id}`)}
              onEdit={() => handleEdit(project)}
            />
          ))}
        </div>
      )}

      <ProjectForm
        project={editingProject}
        open={formOpen}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />
      </div>
    </div>
  );
};

export default Projects;
