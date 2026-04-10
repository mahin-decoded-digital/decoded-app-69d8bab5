import React, { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Home, 
  Calendar, 
  Image as ImageIcon, 
  Bell, 
  Users, 
  FileText,
  Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// Page Imports
import HomePage from '@/pages/HomePage';
import AnnouncementsPage from '@/pages/AnnouncementsPage';
import GalleryPage from '@/pages/GalleryPage';
import StaffPage from '@/pages/StaffPage';
import CalendarPage from '@/pages/CalendarPage';
import EnrollmentPage from '@/pages/EnrollmentPage';

const NAVIGATION = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Calendar', path: '/calendar', icon: Calendar },
  { name: 'Gallery', path: '/gallery', icon: ImageIcon },
  { name: 'Announcements', path: '/announcements', icon: Bell },
  { name: 'Staff', path: '/staff', icon: Users },
];

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-background font-sans">
      {/* Global Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="bg-primary p-1.5 rounded-lg">
              <Heart className="w-5 h-5 text-white" fill="currentColor" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Kinder<span className="text-primary">Connect</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {NAVIGATION.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link 
                  key={item.path} 
                  to={item.path}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <div className="ml-4 flex items-center gap-4 border-l pl-4">
              <Button asChild>
                <Link to="/enrollment">
                  <FileText className="w-4 h-4 mr-2" />
                  Enroll Now
                </Link>
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {NAVIGATION.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive 
                        ? 'bg-primary/10 text-primary' 
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                );
              })}
              <div className="pt-2 mt-2 border-t">
                <Button asChild className="w-full justify-start">
                  <Link to="/enrollment">
                    <FileText className="w-5 h-5 mr-3" />
                    Enroll Now
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/announcements" element={<AnnouncementsPage />} />
          <Route path="/staff" element={<StaffPage />} />
          <Route path="/enrollment" element={<EnrollmentPage />} />
          {/* Fallback Route */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center flex-grow py-20">
              <h2 className="text-3xl font-bold text-foreground mb-4">Page Not Found</h2>
              <p className="text-muted-foreground mb-8">The page you are looking for does not exist.</p>
              <Button asChild>
                <Link to="/">Return Home</Link>
              </Button>
            </div>
          } />
        </Routes>
      </main>

      {/* Global Footer */}
      <footer className="bg-slate-50 border-t py-12 mt-auto">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <Heart className="w-4 h-4 text-white" fill="currentColor" />
              </div>
              <span className="text-lg font-bold text-foreground">
                Kinder<span className="text-primary">Connect</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm">
              Nurturing young minds through interactive learning, transparent communication, and a strong community foundation.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/calendar" className="hover:text-primary transition-colors">Calendar</Link></li>
              <li><Link to="/announcements" className="hover:text-primary transition-colors">Announcements</Link></li>
              <li><Link to="/staff" className="hover:text-primary transition-colors">Our Team</Link></li>
              <li><Link to="/enrollment" className="hover:text-primary transition-colors">Enrollment Info</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>123 Learning Lane</li>
              <li>Education City, ED 12345</li>
              <li>info@kinderconnect.com</li>
              <li>(555) 123-4567</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} KinderConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}