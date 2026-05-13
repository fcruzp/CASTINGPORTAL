import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useProfile } from '@/hooks/useProfile';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/toast';

const actorProfileSchema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  stage_name: z.string().optional(),
  height: z.number().optional(),
  weight: z.number().optional(),
  hair_color: z.string().optional(),
  eye_color: z.string().optional(),
  skills: z.array(z.string()).optional(),
  languages: z.array(z.string()).optional(),
  bio: z.string().max(500).optional(),
  location: z.string().optional(),
});

type ActorProfileForm = z.infer<typeof actorProfileSchema>;

export function ActorProfileForm() {
  const { user } = useAuth();
  const { actorProfile, updateActorProfile, loading } = useProfile(user?.id);
  const { addToast } = useToast();
  const [saving, setSaving] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<ActorProfileForm>({
    resolver: zodResolver(actorProfileSchema),
    defaultValues: {
      first_name: actorProfile?.first_name || '',
      last_name: actorProfile?.last_name || '',
      stage_name: actorProfile?.stage_name || '',
      height: actorProfile?.height || undefined,
      weight: actorProfile?.weight || undefined,
      hair_color: actorProfile?.hair_color || '',
      eye_color: actorProfile?.eye_color || '',
      skills: actorProfile?.skills || [],
      languages: actorProfile?.languages || [],
      bio: actorProfile?.bio || '',
      location: actorProfile?.location || '',
    },
  });

  const onSubmit = async (data: ActorProfileForm) => {
    setSaving(true);
    const { error } = await updateActorProfile(data);
    setSaving(false);

    if (error) {
      addToast({
        title: 'Update failed',
        description: error.message,
        variant: 'destructive',
      });
    } else {
      addToast({
        title: 'Profile updated!',
        description: 'Your actor profile has been saved successfully.',
      });
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Actor Profile</CardTitle>
        <CardDescription>Complete your professional actor profile</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="first_name" className="text-sm font-medium">First Name</label>
              <Input id="first_name" {...register('first_name')} />
              {errors.first_name && (
                <p className="text-sm text-destructive">{errors.first_name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label htmlFor="last_name" className="text-sm font-medium">Last Name</label>
              <Input id="last_name" {...register('last_name')} />
              {errors.last_name && (
                <p className="text-sm text-destructive">{errors.last_name.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="stage_name" className="text-sm font-medium">Stage Name (Optional)</label>
            <Input id="stage_name" {...register('stage_name')} placeholder="Your professional name" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label htmlFor="height" className="text-sm font-medium">Height (cm)</label>
              <Input id="height" type="number" {...register('height', { valueAsNumber: true })} />
            </div>
            <div className="space-y-2">
              <label htmlFor="weight" className="text-sm font-medium">Weight (kg)</label>
              <Input id="weight" type="number" {...register('weight', { valueAsNumber: true })} />
            </div>
            <div className="space-y-2">
              <label htmlFor="hair_color" className="text-sm font-medium">Hair Color</label>
              <Input id="hair_color" {...register('hair_color')} />
            </div>
            <div className="space-y-2">
              <label htmlFor="eye_color" className="text-sm font-medium">Eye Color</label>
              <Input id="eye_color" {...register('eye_color')} />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="location" className="text-sm font-medium">Location</label>
            <Input id="location" {...register('location')} placeholder="City, Country" />
          </div>

          <div className="space-y-2">
            <label htmlFor="bio" className="text-sm font-medium">Bio</label>
            <Textarea 
              id="bio" 
              {...register('bio')} 
              placeholder="Tell us about yourself, your experience, and your goals..."
              rows={4}
            />
            <p className="text-xs text-muted-foreground">Maximum 500 characters</p>
          </div>

          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
