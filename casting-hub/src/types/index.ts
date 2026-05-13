export type Role = 'actor' | 'agent';

export interface Profile {
  id: string;
  role: Role;
  created_at: string;
}

export interface ActorProfile {
  id: string;
  first_name: string;
  last_name: string;
  stage_name?: string;
  height?: number;
  weight?: number;
  hair_color?: string;
  eye_color?: string;
  skills?: string[];
  languages?: string[];
  bio?: string;
  location?: string;
}

export interface CastingCompany {
  id: string;
  company_name: string;
  website?: string;
  description?: string;
}

export interface Media {
  id: string;
  actor_id: string;
  type: 'photo' | 'video';
  url: string;
  title?: string;
}

export interface CastingProject {
  id: string;
  company_id: string;
  title: string;
  description: string;
  role_requirements: string;
  status: 'open' | 'closed';
  created_at?: string;
}

export interface Application {
  id: string;
  actor_id: string;
  project_id: string;
  status: 'applied' | 'reviewing' | 'shortlisted';
  applied_at: string;
  actor_profile?: ActorProfile;
}
