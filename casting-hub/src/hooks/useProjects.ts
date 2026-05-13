import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { CastingProject, Application } from '../types';

export function useProjects() {
  const [projects, setProjects] = useState<CastingProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    setLoading(true);
    const { data, error } = await supabase
      .from('casting_projects')
      .select('*')
      .eq('status', 'open')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setProjects(data as CastingProject[]);
    }
    setLoading(false);
  }

  async function createProject(project: Omit<CastingProject, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('casting_projects')
      .insert(project)
      .select()
      .single();

    if (!error && data) {
      setProjects(prev => [data as CastingProject, ...prev]);
    }

    return { error, data };
  }

  async function updateProject(id: string, updates: Partial<CastingProject>) {
    const { error } = await supabase
      .from('casting_projects')
      .update(updates)
      .eq('id', id);

    if (!error) {
      setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    }

    return { error };
  }

  async function deleteProject(id: string) {
    const { error } = await supabase
      .from('casting_projects')
      .delete()
      .eq('id', id);

    if (!error) {
      setProjects(prev => prev.filter(p => p.id !== id));
    }

    return { error };
  }

  return {
    projects,
    loading,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
  };
}

export function useApplications(projectId?: string) {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (projectId) {
      fetchApplications(projectId);
    }
  }, [projectId]);

  async function fetchApplications(pid: string) {
    setLoading(true);
    const { data, error } = await supabase
      .from('applications')
      .select(`
        *,
        actor_profiles (*)
      `)
      .eq('project_id', pid)
      .order('applied_at', { ascending: false });

    if (!error && data) {
      setApplications(data as Application[]);
    }
    setLoading(false);
  }

  async function applyToProject(actorId: string, projectId: string) {
    const { data, error } = await supabase
      .from('applications')
      .insert({
        actor_id: actorId,
        project_id: projectId,
        status: 'applied',
      })
      .select()
      .single();

    return { error, data };
  }

  async function updateApplicationStatus(applicationId: string, status: Application['status']) {
    const { error } = await supabase
      .from('applications')
      .update({ status })
      .eq('id', applicationId);

    if (!error) {
      setApplications(prev => prev.map(a => 
        a.id === applicationId ? { ...a, status } : a
      ));
    }

    return { error };
  }

  return {
    applications,
    loading,
    fetchApplications,
    applyToProject,
    updateApplicationStatus,
  };
}
