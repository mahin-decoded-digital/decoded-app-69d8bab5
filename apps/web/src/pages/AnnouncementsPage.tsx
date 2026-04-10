import React, { useState, useEffect, useMemo } from 'react';
import { useDataStore } from '@/store/useDataStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Bell, Plus, Pencil, Trash2, Calendar } from 'lucide-react';
import { Announcement } from '@/types';

export default function AnnouncementsPage() {
  const announcements = useDataStore((state) => state.announcements);
  const fetchAnnouncements = useDataStore((state) => state.fetchAnnouncements);
  const addAnnouncement = useDataStore((state) => state.addAnnouncement);
  const updateAnnouncement = useDataStore((state) => state.updateAnnouncement);
  const deleteAnnouncement = useDataStore((state) => state.deleteAnnouncement);

  const [isAdmin, setIsAdmin] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  useEffect(() => {
    fetchAnnouncements();
  }, [fetchAnnouncements]);

  const sortedAnnouncements = useMemo(() => {
    return [...(announcements ?? [])].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [announcements]);

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await addAnnouncement({
      title: formData.get('title') as string,
      content: formData.get('content') as string,
      date: new Date().toISOString().split('T')[0],
    });
    setIsAddOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Bell className="h-8 w-8 text-primary" />
            Announcements
          </h1>
          <p className="text-muted-foreground mt-2">
            Stay up to date with the latest news and updates from KinderConnect.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            variant={isAdmin ? "secondary" : "outline"} 
            onClick={() => setIsAdmin(!isAdmin)}
          >
            {isAdmin ? "Exit Admin Mode" : "Admin Mode"}
          </Button>

          {isAdmin && (
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" /> Add Announcement
                </Button>
              </DialogTrigger>
              <DialogContent>
                <form onSubmit={handleAdd}>
                  <DialogHeader>
                    <DialogTitle>New Announcement</DialogTitle>
                    <DialogDescription>Create a new announcement for parents and staff.</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Title</Label>
                      <Input id="title" name="title" required placeholder="e.g., Winter Holiday Schedule" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="content">Content</Label>
                      <Textarea 
                        id="content" 
                        name="content" 
                        required 
                        placeholder="Announcement details..." 
                        rows={5} 
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">
                      Post Announcement
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {sortedAnnouncements.length === 0 ? (
          <div className="text-center py-16 bg-muted/30 rounded-lg border border-dashed border-border">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium text-foreground">No announcements yet</h3>
            <p className="text-muted-foreground mt-1">Check back later for updates.</p>
          </div>
        ) : (
          sortedAnnouncements.map((announcement) => (
            <AnnouncementCard 
              key={announcement.id} 
              announcement={announcement}
              isAdmin={isAdmin}
              onUpdate={updateAnnouncement}
              onDelete={deleteAnnouncement}
            />
          ))
        )}
      </div>
    </div>
  );
}

interface AnnouncementCardProps {
  announcement: Announcement;
  isAdmin: boolean;
  onUpdate: (id: string, updates: Partial<Announcement>) => void;
  onDelete: (id: string) => void;
}

function AnnouncementCard({ announcement, isAdmin, onUpdate, onDelete }: AnnouncementCardProps) {
  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleEdit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await onUpdate(announcement.id, {
      title: formData.get('title') as string,
      content: formData.get('content') as string,
    });
    setIsEditOpen(false);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <div>
            <CardTitle className="text-xl">{announcement.title}</CardTitle>
            <CardDescription className="flex items-center gap-1 mt-1">
              <Calendar className="h-3 w-3" />
              {new Date(announcement.date).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </CardDescription>
          </div>
          {isAdmin && (
            <div className="flex items-center gap-1">
              <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                    <Pencil className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <form onSubmit={handleEdit}>
                    <DialogHeader>
                      <DialogTitle>Edit Announcement</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="edit-title">Title</Label>
                        <Input 
                          id="edit-title" 
                          name="title" 
                          defaultValue={announcement.title} 
                          required 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="edit-content">Content</Label>
                        <Textarea 
                          id="edit-content" 
                          name="content" 
                          defaultValue={announcement.content} 
                          required 
                          rows={5} 
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIsEditOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">
                        Save Changes
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>

              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                onClick={async () => {
                  if (window.confirm('Are you sure you want to delete this announcement?')) {
                    await onDelete(announcement.id);
                  }
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
          {announcement.content}
        </p>
      </CardContent>
    </Card>
  );
}