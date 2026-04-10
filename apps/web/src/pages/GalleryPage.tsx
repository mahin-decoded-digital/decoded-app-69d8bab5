import React, { useState, useEffect } from 'react';
import { useDataStore } from '@/store/useDataStore';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trash2, Plus, X } from 'lucide-react';
import { Photo } from '@/types';

export default function GalleryPage() {
  const photos = useDataStore((s) => s.photos);
  const fetchPhotos = useDataStore((s) => s.fetchPhotos);
  const addPhoto = useDataStore((s) => s.addPhoto);
  const deletePhoto = useDataStore((s) => s.deletePhoto);

  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [newCaption, setNewCaption] = useState('');

  useEffect(() => {
    fetchPhotos();
  }, [fetchPhotos]);

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl || !newCaption) return;
    await addPhoto({ url: newUrl, caption: newCaption });
    setNewUrl('');
    setNewCaption('');
    setIsAddOpen(false);
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">Photo Gallery</h1>
          <p className="text-muted-foreground mt-2">Glimpses into our daily activities and fun at KinderConnect.</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" /> Add Photo
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Photo</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="url">Image URL</Label>
                <Input 
                  id="url" 
                  value={newUrl} 
                  onChange={(e) => setNewUrl(e.target.value)} 
                  placeholder="https://example.com/image.jpg" 
                  required 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="caption">Caption</Label>
                <Input 
                  id="caption" 
                  value={newCaption} 
                  onChange={(e) => setNewCaption(e.target.value)} 
                  placeholder="Children painting together..." 
                  required 
                />
              </div>
              <DialogFooter className="pt-4">
                <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Save Photo</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {(photos ?? []).length === 0 ? (
        <div className="text-center py-16 px-4 bg-muted/20 border-2 border-dashed rounded-xl">
          <p className="text-lg text-muted-foreground">No photos available yet. Add one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {(photos ?? []).map((photo) => (
            <div 
              key={photo.id} 
              className="group relative rounded-xl overflow-hidden border bg-card shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div 
                className="aspect-square cursor-pointer bg-muted/30"
                onClick={() => setSelectedPhoto(photo)}
              >
                <img 
                  src={photo.url} 
                  alt={photo.caption} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://placehold.co/800x600/e2e8f0/64748b?text=Image+Not+Found';
                  }}
                />
              </div>
              <div className="p-4">
                <p className="text-sm font-medium text-foreground truncate" title={photo.caption}>
                  {photo.caption}
                </p>
              </div>
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                onClick={async (e) => {
                  e.stopPropagation();
                  await deletePhoto(photo.id);
                }}
                title="Delete photo"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Dialog */}
      <Dialog open={!!selectedPhoto} onOpenChange={(open) => !open && setSelectedPhoto(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none shadow-none focus:outline-none">
          <div className="relative flex flex-col items-center justify-center">
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 sm:-right-12 text-white hover:bg-white/20 z-50 rounded-full"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="h-8 w-8" />
            </Button>
            {selectedPhoto && (
              <div className="flex flex-col bg-black/90 rounded-xl overflow-hidden shadow-2xl border border-white/10 w-full">
                <img 
                  src={selectedPhoto.url} 
                  alt={selectedPhoto.caption} 
                  className="w-full h-auto max-h-[75vh] object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://placehold.co/1200x800/222222/64748b?text=Image+Not+Found';
                  }}
                />
                <div className="p-4 text-center border-t border-white/10 bg-black/50">
                  <p className="text-lg font-medium text-white">{selectedPhoto.caption}</p>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}