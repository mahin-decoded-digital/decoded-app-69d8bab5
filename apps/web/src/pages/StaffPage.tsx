import React, { useState, useEffect } from 'react';
import { useDataStore } from '@/store/useDataStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Plus, Trash2, Edit, User } from 'lucide-react';
import { Teacher } from '@/types';

export default function StaffPage() {
  const teachers = useDataStore((s) => s.teachers);
  const fetchTeachers = useDataStore((s) => s.fetchTeachers);
  const addTeacher = useDataStore((s) => s.addTeacher);
  const updateTeacher = useDataStore((s) => s.updateTeacher);
  const deleteTeacher = useDataStore((s) => s.deleteTeacher);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    bio: '',
    contact: ''
  });

  useEffect(() => {
    fetchTeachers();
  }, [fetchTeachers]);

  const resetForm = () => setFormData({ name: '', role: '', bio: '', contact: '' });

  const handleAddClick = () => {
    resetForm();
    setIsAddOpen(true);
  };

  const handleEditClick = (teacher: Teacher) => {
    setFormData({
      name: teacher.name,
      role: teacher.role,
      bio: teacher.bio,
      contact: teacher.contact
    });
    setEditingTeacherId(teacher.id);
    setIsEditOpen(true);
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.role || !formData.bio || !formData.contact) return;
    await addTeacher(formData);
    setIsAddOpen(false);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTeacherId || !formData.name || !formData.role) return;
    await updateTeacher(editingTeacherId, formData);
    setIsEditOpen(false);
  };

  const TeacherFormFields = () => (
    <div className="space-y-4 py-2">
      <div className="space-y-2">
        <Label htmlFor="name">Full Name</Label>
        <Input 
          id="name" 
          value={formData.name} 
          onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
          placeholder="Jane Doe" 
          required 
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="role">Role or Position</Label>
        <Input 
          id="role" 
          value={formData.role} 
          onChange={(e) => setFormData({ ...formData, role: e.target.value })} 
          placeholder="Lead Educator" 
          required 
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact">Contact Email</Label>
        <Input 
          id="contact" 
          type="email"
          value={formData.contact} 
          onChange={(e) => setFormData({ ...formData, contact: e.target.value })} 
          placeholder="jane.doe@kinderconnect.com" 
          required 
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="bio">Biography</Label>
        <Textarea 
          id="bio" 
          value={formData.bio} 
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })} 
          placeholder="A short bio detailing experience and passions..." 
          className="min-h-[100px]"
          required 
        />
      </div>
    </div>
  );

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">Our Teachers</h1>
          <p className="text-muted-foreground mt-2">Meet the dedicated educators nurturing your children at KinderConnect.</p>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAddClick} className="bg-primary">
              <Plus className="mr-2 h-4 w-4" /> Add Teacher
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Teacher</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddSubmit}>
              <TeacherFormFields />
              <DialogFooter className="mt-6">
                <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                <Button type="submit">Save Teacher</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Edit Teacher Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Teacher Profile</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditSubmit}>
            <TeacherFormFields />
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setIsEditOpen(false)}>Cancel</Button>
              <Button type="submit">Update Profile</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {(teachers ?? []).length === 0 ? (
        <div className="text-center py-16 px-4 bg-muted/20 border-2 border-dashed rounded-xl">
          <p className="text-lg text-muted-foreground">No teachers listed yet. Add one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(teachers ?? []).map((teacher) => (
            <Card key={teacher.id} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="h-2 bg-primary/20 w-full" />
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-primary leading-tight">
                      {teacher.name}
                    </CardTitle>
                    <CardDescription className="font-medium text-foreground mt-1">
                      {teacher.role}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {teacher.bio}
                </p>
                <div className="flex items-center text-sm font-medium text-primary bg-primary/5 p-3 rounded-md">
                  <Mail className="h-4 w-4 mr-3 shrink-0" />
                  <a 
                    href={`mailto:${teacher.contact}`} 
                    className="hover:underline truncate"
                    title={teacher.contact}
                  >
                    {teacher.contact}
                  </a>
                </div>
              </CardContent>
              <CardFooter className="pt-4 border-t flex justify-end gap-3 bg-muted/10">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => handleEditClick(teacher)}
                  className="bg-background"
                >
                  <Edit className="h-4 w-4 mr-2" /> Edit
                </Button>
                <Button 
                  variant="destructive" 
                  size="sm" 
                  onClick={async () => await deleteTeacher(teacher.id)}
                >
                  <Trash2 className="h-4 w-4 mr-2" /> Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}