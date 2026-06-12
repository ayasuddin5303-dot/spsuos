
import React from 'react';
import { Helmet } from 'react-helmet';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ContactForm from '@/components/ContactForm.jsx';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactPage = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'pss@sussex.ac.uk',
      description: 'We typically respond within 24 hours'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+44 1273 606755',
      description: 'Available during office hours'
    },
    {
      icon: MapPin,
      title: 'Location',
      content: 'Falmer House, University of Sussex',
      description: 'Brighton, BN1 9RH'
    },
    {
      icon: Clock,
      title: 'Office Hours',
      content: 'Monday - Friday, 10:00 - 16:00',
      description: 'Term time only'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Contact Us - PSS-UOS</title>
        <meta name="description" content="Get in touch with the Psychology Society at University of Sussex. Send us a message or visit us during office hours." />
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
                  Contact us
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Have a question or want to get involved? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
              </motion.div>
            </div>
          </section>

          <section className="section-padding bg-background">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-2xl md:text-3xl font-bold mb-6">Send us a message</h2>
                  <Card>
                    <CardContent className="pt-6">
                      <ContactForm />
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-2xl md:text-3xl font-bold mb-6">Contact information</h2>
                  <div className="space-y-6">
                    {contactInfo.map((info, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <Card className="hover:shadow-lg transition-all duration-300">
                          <CardHeader>
                            <div className="flex items-start gap-4">
                              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                <info.icon className="h-6 w-6 text-primary" />
                              </div>
                              <div className="flex-grow">
                                <CardTitle className="text-lg font-semibold mb-1">
                                  {info.title}
                                </CardTitle>
                                <p className="text-base font-medium mb-1">
                                  {info.content}
                                </p>
                                <CardDescription className="text-sm">
                                  {info.description}
                                </CardDescription>
                              </div>
                            </div>
                          </CardHeader>
                        </Card>
                      </motion.div>
                    ))}
                  </div>

                  <Card className="mt-6 bg-muted">
                    <CardHeader>
                      <CardTitle className="text-lg font-semibold">
                        Visit us
                      </CardTitle>
                      <CardDescription>
                        Our office is located in Falmer House on the University of Sussex campus. Drop by during office hours to meet the team, ask questions, or learn more about membership.
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ContactPage;
