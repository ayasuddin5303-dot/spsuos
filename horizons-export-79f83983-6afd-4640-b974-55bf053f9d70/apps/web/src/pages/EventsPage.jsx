
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import EventCard from '@/components/EventCard.jsx';
import { motion } from 'framer-motion';

const EventsPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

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
    },
    {
      id: 3,
      title: 'Research Methods Seminar',
      date: '2026-06-28',
      location: 'Jubilee Building, Lecture Theatre 3',
      description: 'Learn advanced research methodologies from Professor James O\'Connor. Covers experimental design, statistical analysis, and ethical considerations.',
      capacity: 60,
      attendees: 41
    },
    {
      id: 4,
      title: 'Career Development Panel',
      date: '2026-07-05',
      location: 'Bramber House, Conference Room',
      description: 'Meet psychology professionals from various fields including clinical, educational, and organizational psychology. Q&A session and networking opportunity.',
      capacity: 80,
      attendees: 53
    },
    {
      id: 5,
      title: 'Neuroscience and Behavior Symposium',
      date: '2026-07-12',
      location: 'Arundel Building, Auditorium',
      description: 'Full-day symposium featuring presentations on the latest neuroscience research and its implications for understanding human behavior.',
      capacity: 150,
      attendees: 98
    },
    {
      id: 6,
      title: 'Social Psychology Discussion Group',
      date: '2026-07-18',
      location: 'Library Study Room 4B',
      description: 'Informal discussion group exploring current topics in social psychology. Open to all members, no prior preparation required.',
      capacity: 25,
      attendees: 18
    }
  ];

  const pastEvents = [
    {
      id: 7,
      title: 'Introduction to Clinical Psychology',
      date: '2026-05-20',
      location: 'Pevensey 2 Building, Room 1C3',
      description: 'Guest lecture by Dr. Emma Richardson on clinical psychology practice, training pathways, and career opportunities in the NHS.',
      capacity: 70,
      attendees: 68
    },
    {
      id: 8,
      title: 'Psychology Society Welcome Event',
      date: '2026-05-10',
      location: 'Student Union, Bar Area',
      description: 'Welcome event for new and returning members. Meet the committee, learn about upcoming activities, and connect with fellow students.',
      capacity: 100,
      attendees: 94
    },
    {
      id: 9,
      title: 'Developmental Psychology Workshop',
      date: '2026-04-28',
      location: 'Jubilee Building, Seminar Room 2',
      description: 'Interactive workshop on child development theories and research methods. Led by Dr. Michael Zhang from the Psychology Department.',
      capacity: 40,
      attendees: 37
    },
    {
      id: 10,
      title: 'Mindfulness and Wellbeing Session',
      date: '2026-04-15',
      location: 'Falmer House, Meditation Room',
      description: 'Practical mindfulness session focusing on stress reduction techniques and wellbeing strategies for students during exam period.',
      capacity: 30,
      attendees: 30
    }
  ];

  return (
    <>
      <Helmet>
        <title>Events - PSS-UOS</title>
        <meta name="description" content="Discover upcoming and past events organized by the Psychology Society at University of Sussex. Join workshops, seminars, and networking opportunities." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow">
          <section className="section-padding bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl mx-auto text-center"
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{ letterSpacing: '-0.02em' }}>
                  Events
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Join us for workshops, seminars, social gatherings, and professional development opportunities throughout the academic year.
                </p>
              </motion.div>
            </div>
          </section>

          <section className="section-padding bg-background">
            <div className="container-custom">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
                  <TabsTrigger value="upcoming" className="text-base">
                    Upcoming Events
                  </TabsTrigger>
                  <TabsTrigger value="past" className="text-base">
                    Past Events
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="upcoming" className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {upcomingEvents.map((event, index) => (
                      <EventCard key={event.id} event={event} index={index} />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="past" className="mt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pastEvents.map((event, index) => (
                      <EventCard key={event.id} event={event} index={index} />
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default EventsPage;
