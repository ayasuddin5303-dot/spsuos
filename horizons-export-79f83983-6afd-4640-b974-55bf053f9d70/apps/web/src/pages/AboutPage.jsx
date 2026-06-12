
import React from 'react';
import { Helmet } from 'react-helmet';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Target, Eye, Heart, Lightbulb, Users, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutPage = () => {
  const values = [
    {
      icon: Heart,
      title: 'Inclusivity',
      description: 'We welcome students from all backgrounds and levels of study, creating a supportive environment where everyone can thrive.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We encourage creative thinking and exploration of new ideas in psychological research and practice.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: "We believe in the power of working together, sharing knowledge, and supporting each other's growth."
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for high standards in all our activities, from academic events to social gatherings.'
    }
  ];

  const team = [
    {
      name: 'Anika Bergström',
      role: 'President',
      bio: 'Final year student specializing in cognitive neuroscience. Passionate about making psychology accessible to all.'
    },
    {
      name: 'Kwame Asante',
      role: 'Vice President',
      bio: 'Third year student focusing on developmental psychology. Coordinates our outreach and community programs.'
    },
    {
      name: 'Lucia Torres',
      role: 'Events Coordinator',
      bio: 'Second year student interested in social psychology. Organizes workshops, talks, and social events.'
    },
    {
      name: 'Raj Patel',
      role: 'Communications Officer',
      bio: 'Third year student studying clinical psychology. Manages our social media and member communications.'
    },
    {
      name: 'Maya Chen',
      role: 'Treasurer',
      bio: 'Final year student with a focus on organizational psychology. Oversees finances and sponsorships.'
    },
    {
      name: 'Elena Kowalski',
      role: 'Academic Liaison',
      bio: 'Second year student passionate about research methods. Connects members with research opportunities.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - PSS-UOS</title>
        <meta name="description" content="Learn about the Psychology Society at University of Sussex, our mission, values, and the team dedicated to building a thriving psychology community." />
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
                  About PSS-UOS
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  The Psychology Society at University of Sussex has been fostering a vibrant community of psychology enthusiasts since 2012. We bring together students, researchers, and professionals to explore the fascinating world of psychology.
                </p>
              </motion.div>
            </div>
          </section>

          <section className="section-padding bg-background">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Target className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold">Our mission</h2>
                  </div>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    To create an inclusive and engaging community that supports psychology students in their academic journey, professional development, and personal growth. We aim to bridge the gap between theoretical knowledge and practical application while fostering meaningful connections among students, faculty, and professionals.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <Eye className="h-6 w-6 text-secondary" />
                    </div>
                    <h2 className="text-3xl font-bold">Our vision</h2>
                  </div>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    To be the leading student psychology society in the UK, recognized for our innovative programs, strong community engagement, and commitment to advancing psychological understanding. We envision a future where every psychology student at Sussex feels supported, inspired, and equipped to make meaningful contributions to the field.
                  </p>
                </motion.div>
              </div>

              <div className="mb-20">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-12"
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Our core values</h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    These principles guide everything we do as a society
                  </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {values.map((value, index) => (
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
                            <value.icon className="h-6 w-6 text-primary" />
                          </div>
                          <CardTitle className="text-xl font-semibold">
                            {value.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground leading-relaxed">
                            {value.description}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-12"
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet our team</h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Dedicated students working to make PSS-UOS the best it can be
                  </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {team.map((member, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Card className="h-full hover:shadow-lg transition-all duration-300">
                        <CardHeader>
                          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 text-white text-2xl font-bold">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <CardTitle className="text-xl font-semibold">
                            {member.name}
                          </CardTitle>
                          <Badge variant="secondary" className="w-fit">
                            {member.role}
                          </Badge>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {member.bio}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
