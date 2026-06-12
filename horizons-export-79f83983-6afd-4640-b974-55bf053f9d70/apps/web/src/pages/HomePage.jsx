
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import EventCard from '@/components/EventCard.jsx';
import { Brain, Users, BookOpen, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const HomePage = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: 'Cognitive Psychology Workshop',
      date: '2026-06-15',
      location: 'Pevensey 1 Building, Room 2A5',
      description: 'Explore the latest research in cognitive psychology with Dr. Sarah Mitchell. Interactive session covering memory, attention, and decision-making processes.',
      capacity: 45,
      attendees: 32
    },
    {
      id: 2,
      title: 'Mental Health Awareness Week',
      date: '2026-06-22',
      location: 'Student Union, Main Hall',
      description: 'Join us for a week-long series of talks, workshops, and activities focused on mental health awareness and wellbeing strategies for students.',
      capacity: 120,
      attendees: 87
    }
  ];

  const features = [
    {
      icon: Brain,
      title: 'Research opportunities',
      description: 'Engage with cutting-edge psychological research and contribute to ongoing studies within our department.'
    },
    {
      icon: Users,
      title: 'Community building',
      description: 'Connect with fellow psychology students, share experiences, and build lasting professional relationships.'
    },
    {
      icon: BookOpen,
      title: 'Academic support',
      description: 'Access study groups, revision sessions, and peer mentoring to excel in your psychology studies.'
    },
    {
      icon: Calendar,
      title: 'Regular events',
      description: 'Attend workshops, guest lectures, social gatherings, and career development sessions throughout the year.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>PSS-UOS - Psychology Society at University of Sussex</title>
        <meta name="description" content="Join the Psychology Society at University of Sussex. Explore the mind, build community, and advance your understanding of psychology through events, research, and networking." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow">
          <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
            <div 
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1677730277400-097e5da58a56)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />
            <div className="absolute inset-0 z-10 hero-overlay" />
            
            <div className="relative z-20 container-custom text-center text-white">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Psychology Society
                </h1>
                <p className="text-xl md:text-2xl font-medium mb-8 max-w-2xl mx-auto leading-snug">
                  Exploring the mind, building community
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="text-base transition-all duration-200 active:scale-[0.98]">
                    <Link to="/membership">Join Us Today</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="text-base bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 transition-all duration-200 active:scale-[0.98]">
                    <Link to="/events">View Events</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>

          <section className="section-padding bg-background">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                  Welcome to PSS-UOS
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  The Psychology Society at University of Sussex is a student-led community dedicated to fostering academic excellence, professional development, and meaningful connections among psychology students. Whether you're passionate about research, seeking career guidance, or simply want to meet like-minded individuals, PSS-UOS is your home.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-all duration-300">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                          <feature.icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-xl font-semibold">
                          {feature.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base leading-relaxed">
                          {feature.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="section-padding bg-muted">
            <div className="container-custom">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-2 leading-tight">
                    Upcoming events
                  </h2>
                  <p className="text-muted-foreground">
                    Join us for our latest workshops and activities
                  </p>
                </div>
                <Button asChild variant="outline" className="transition-all duration-200 active:scale-[0.98]">
                  <Link to="/events" className="flex items-center gap-2">
                    View All Events
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {upcomingEvents.map((event, index) => (
                  <EventCard key={event.id} event={event} index={index} />
                ))}
              </div>
            </div>
          </section>

          <section className="section-padding bg-primary text-primary-foreground">
            <div className="container-custom text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                  Ready to join our community?
                </h2>
                <p className="text-lg mb-8 max-w-2xl mx-auto leading-relaxed opacity-90">
                  Become a member of PSS-UOS and unlock access to exclusive events, networking opportunities, and resources to support your psychology journey.
                </p>
                <Button asChild size="lg" variant="secondary" className="transition-all duration-200 active:scale-[0.98]">
                  <Link to="/membership">Become a Member</Link>
                </Button>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
