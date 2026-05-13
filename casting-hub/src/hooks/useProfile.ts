import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { ActorProfile, CastingCompany, Media } from '../types';

export function useProfile(userId: string | undefined) {
  const [actorProfile, setActorProfile] = useState<ActorProfile | null>(null);
  const [companyProfile, setCompanyProfile] = useState<CastingCompany | null>(null);
  const [media, setMedia] = useState<Media[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    async function fetchProfile() {
      setLoading(true);
      
      // Fetch actor profile
      const { data: actorData } = await supabase
        .from('actor_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      // Fetch company profile
      const { data: companyData } = await supabase
        .from('casting_companies')
        .select('*')
        .eq('id', userId)
        .single();

      // Fetch media
      const { data: mediaData } = await supabase
        .from('media')
        .select('*')
        .eq('actor_id', userId);

      if (actorData) setActorProfile(actorData as ActorProfile);
      if (companyData) setCompanyProfile(companyData as CastingCompany);
      if (mediaData) setMedia(mediaData as Media[]);
      
      setLoading(false);
    }

    fetchProfile();
  }, [userId]);

  const updateActorProfile = async (updates: Partial<ActorProfile>) => {
    if (!userId) return { error: new Error('No user ID') };
    
    const { error } = await supabase
      .from('actor_profiles')
      .update(updates)
      .eq('id', userId);

    if (!error) {
      setActorProfile(prev => prev ? { ...prev, ...updates } : null);
    }

    return { error };
  };

  const updateCompanyProfile = async (updates: Partial<CastingCompany>) => {
    if (!userId) return { error: new Error('No user ID') };
    
    const { error } = await supabase
      .from('casting_companies')
      .update(updates)
      .eq('id', userId);

    if (!error) {
      setCompanyProfile(prev => prev ? { ...prev, ...updates } : null);
    }

    return { error };
  };

  const addMedia = async (mediaItem: Omit<Media, 'id'>) => {
    const { data, error } = await supabase
      .from('media')
      .insert(mediaItem)
      .select()
      .single();

    if (!error && data) {
      setMedia(prev => [...prev, data as Media]);
    }

    return { error, data };
  };

  const deleteMedia = async (mediaId: string) => {
    const { error } = await supabase
      .from('media')
      .delete()
      .eq('id', mediaId);

    if (!error) {
      setMedia(prev => prev.filter(m => m.id !== mediaId));
    }

    return { error };
  };

  return {
    actorProfile,
    companyProfile,
    media,
    loading,
    updateActorProfile,
    updateCompanyProfile,
    addMedia,
    deleteMedia,
  };
}
