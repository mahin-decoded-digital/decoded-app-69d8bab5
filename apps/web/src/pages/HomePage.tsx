import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Image as ImageIcon, Bell, Users, FileText } from 'lucide-react';
import { useDataStore } from '@/store/useDataStore';

export default function HomePage() {
  const fetchEvents = useDataStore(s => s.fetchEvents);
  const fetchPhotos = useDataStore(s => s.fetchPhotos);
  const fetchAnnouncements = useDataStore(s => s.fetchAnnouncements);
  const fetchTeachers = useDataStore(s => s.fetchTeachers);

  useEffect(() => {
    // Fetch critical initial data if needed on homepage (optional, but good practice to warm cache)
    fetchEvents();
    fetchPhotos();
    fetchAnnouncements();
    fetchTeachers();
  }, [fetchEvents, fetchPhotos, fetchAnnouncements, fetchTeachers]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary/5 py-16 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left space-y-8">
            <h1 className="text-5xl md:text-6xl font-extrabold text-foreground tracking-tight leading-tight">
              Welcome to <br />
              <span className="text-[#f472b6]">KinderConnect</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto md:mx-0">
              A nurturing community portal for parents, teachers, and administrators. 
              Stay engaged with your child's learning journey every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/enrollment">
                  Enroll Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-background/50">
                <Link to="/announcements">
                  Latest News
                </Link>
              </Button>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md md:max-w-none relative">
            <div className="absolute inset-0 bg-[#f472b6]/20 rounded-3xl transform rotate-3 scale-105 opacity-50"></div>
            <img 
              src="https://placehold.co/800x600/e0e7ff/4f46e5?text=Engaging+Learning" 
              alt="Engaging Learning" 
              className="relative rounded-3xl shadow-xl border-4 border-background w-full object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 flex-1">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Everything you need in one place
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Calendar className="h-8 w-8 text-primary" />}
              title="Interactive Calendar"
              description="Keep track of upcoming events, holidays, and important dates in our school schedule."
              link="/calendar"
              linkText="View Calendar"
            />
            <FeatureCard 
              icon={<ImageIcon className="h-8 w-8 text-[#f472b6]" />}
              title="Photo Gallery"
              description="Get a glimpse into our daily activities and the nurturing environment we provide."
              link="/gallery"
              linkText="View Gallery"
            />
            <FeatureCard 
              icon={<Bell className="h-8 w-8 text-primary" />}
              title="Announcements"
              description="Never miss a critical update or news from our administration and teachers."
              link="/announcements"
              linkText="Read Updates"
            />
            <FeatureCard 
              icon={<Users className="h-8 w-8 text-[#f472b6]" />}
              title="Teacher Profiles"
              description="Learn more about our dedicated educators and find their contact information."
              link="/staff"
              linkText="Meet Teachers"
            />
            <FeatureCard 
              icon={<FileText className="h-8 w-8 text-primary" />}
              title="Enrollment"
              description="Streamlined forms for inquiries and enrollment to get your child started with us."
              link="/enrollment"
              linkText="Start Inquiry"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  linkText: string;
}

function FeatureCard({ icon, title, description, link, linkText }: FeatureCardProps) {
  return (
    <div className="p-6 rounded-2xl border border-border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-4 bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground mb-6 line-clamp-3">{description}</p>
      <Button asChild variant="link" className="px-0 text-primary hover:text-primary/80">
        <Link to={link}>
          {linkText} <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}