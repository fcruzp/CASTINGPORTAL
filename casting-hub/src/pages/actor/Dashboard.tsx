import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { ActorProfileForm } from './ActorProfileForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function ActorDashboard() {
  const { user } = useAuth();
  const { actorProfile, media } = useProfile(user?.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        Actor Dashboard
      </h1>

      <div className="grid gap-8">
        <ActorProfileForm />

        <Card>
          <CardHeader>
            <CardTitle>My Media</CardTitle>
          </CardHeader>
          <CardContent>
            {media.length === 0 ? (
              <p className="text-muted-foreground">No media uploaded yet.</p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {media.map((item) => (
                  <div key={item.id} className="relative aspect-square rounded-lg overflow-hidden bg-slate-800">
                    {item.type === 'photo' ? (
                      <img src={item.url} alt={item.title || 'Photo'} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-4xl">🎬</span>
                      </div>
                    )}
                    {item.title && (
                      <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2">
                        <p className="text-xs text-white truncate">{item.title}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            <Button className="mt-4" variant="outline">
              + Add Media
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
