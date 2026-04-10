import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDataStore } from '@/store/useDataStore';
import {CheckCircle, Heart, Star, Shield, ArrowRight, User, Ban} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function EnrollmentPage() {
  const addInquiry = useDataStore((s) => s.addInquiry);
  // Optional: fetch inquiries if we ever display them here, though right now it just adds them
  
  const [parentName, setParentName] = useState('');
  const [childName, setChildName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!parentName.trim() || !childName.trim()) {
      return;
    }

    await addInquiry({
      parentName,
      childName,
    });

    setIsSubmitted(true);
  };

  const resetForm = () => {
    setParentName('');
    setChildName('');
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50/50 py-12 px-4">
      <div className="container mx-auto max-w-5xl">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Join the KinderConnect Family
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're thrilled you're considering us for your child's early education. 
            Fill out the inquiry form below, and our team will get in touch to schedule a tour.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Information Side */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-border/50">
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-400" />
                Why Choose Us?
              </h3>
              
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Nurturing Environment</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Our educators provide a warm, supportive space where every child feels valued and encouraged to explore.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-pink-500/10 rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-pink-500" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Safe & Secure Facilities</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      We prioritize your child's safety with secure access, constant supervision, and strict health protocols.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-500/10 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Holistic Curriculum</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Our programs blend play-based learning with structured activities to foster cognitive and social development.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-primary text-primary-foreground p-8 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold mb-2">Have questions?</h3>
              <p className="text-primary-foreground/80 mb-4">
                Our admissions team is here to help you every step of the way.
              </p>
              <p className="font-medium">
                Call us: (555) 123-4567
              </p>
              <p className="font-medium">
                Email: admissions@kinderconnect.com
              </p>
            </div>
          </div>

          {/* Form Side */}
          <div>
            <Card className="border-t-4 border-t-primary shadow-lg">
              {!isSubmitted ? (
                <>
                  <CardHeader>
                    <CardTitle className="text-2xl">Enrollment Inquiry</CardTitle>
                    <CardDescription>
                      Please provide your details, and we'll reach out soon.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="parentName" className="flex items-center gap-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          Parent / Guardian Name
                        </Label>
                        <Input
                          id="parentName"
                          placeholder="e.g., Jane Doe"
                          value={parentName}
                          onChange={(e) => setParentName(e.target.value)}
                          required
                          className="h-12"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="childName" className="flex items-center gap-2">
                          <Ban className="w-4 h-4 text-muted-foreground" />
                          Child's Name
                        </Label>
                        <Input
                          id="childName"
                          placeholder="e.g., Tommy Doe"
                          value={childName}
                          onChange={(e) => setChildName(e.target.value)}
                          required
                          className="h-12"
                        />
                      </div>

                      <Button type="submit" className="w-full h-12 text-lg" size="lg">
                        Submit Inquiry
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </form>
                  </CardContent>
                  <CardFooter className="bg-muted/30 text-sm text-muted-foreground text-center flex justify-center py-4">
                    We respect your privacy. Your information is secure.
                  </CardFooter>
                </>
              ) : (
                <div className="p-12 flex flex-col items-center justify-center text-center space-y-6 min-h-[400px]">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-bold text-foreground">Thank You!</h3>
                    <p className="text-muted-foreground text-lg">
                      Your inquiry for <strong>{childName}</strong> has been received.
                    </p>
                    <p className="text-muted-foreground">
                      Our admissions team will contact <strong>{parentName}</strong> shortly to discuss the next steps.
                    </p>
                  </div>
                  <div className="pt-6 flex flex-col gap-3 w-full max-w-xs">
                    <Button onClick={resetForm} variant="outline" className="w-full">
                      Submit Another Inquiry
                    </Button>
                    <Button asChild className="w-full">
                      <Link to="/">Return to Home</Link>
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}