
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Check, Users, Calendar, BookOpen, Award, Briefcase, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const MembershipPage = () => {
  const benefits = [
    {
      icon: Calendar,
      title: 'Exclusive events',
      description: 'Access to workshops, seminars, and guest lectures from leading psychology professionals'
    },
    {
      icon: Users,
      title: 'Networking opportunities',
      description: 'Connect with fellow students, alumni, and professionals in the psychology field'
    },
    {
      icon: BookOpen,
      title: 'Academic support',
      description: 'Study groups, revision sessions, and peer mentoring programs'
    },
    {
      icon: Briefcase,
      title: 'Career development',
      description: 'CV workshops, interview preparation, and career guidance sessions'
    },
    {
      icon: Award,
      title: 'Research opportunities',
      description: 'Get involved in ongoing research projects and gain valuable experience'
    },
    {
      icon: Heart,
      title: 'Wellbeing support',
      description: 'Access to mindfulness sessions and mental health awareness programs'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Complete the application',
      description: 'Fill out our simple online membership form with your details and university information.'
    },
    {
      number: '02',
      title: 'Pay membership fee',
      description: 'Annual membership is £12 for students. Payment can be made online or in person.'
    },
    {
      number: '03',
      title: 'Receive confirmation',
      description: "You'll receive a welcome email with your membership details and upcoming events."
    },
    {
      number: '04',
      title: 'Start participating',
      description: 'Attend events, join our online community, and make the most of your membership.'
    }
  ];

  const tiers = [
    {
      name: 'Standard Member',
      price: '£12',
      period: 'per year',
      description: 'Perfect for psychology students looking to engage with the community',
      features: [
        'Access to all society events',
        'Member-only workshops',
        'Online community access',
        'Monthly newsletter',
        'Voting rights at AGM'
      ],
      highlighted: false
    },
    {
      name: 'Committee Member',
      price: 'Application',
      period: 'based',
      description: 'Take an active role in running the society and shaping its future',
      features: [
        'All standard member benefits',
        'Leadership experience',
        'Event planning involvement',
        'Direct faculty liaison',
        'Enhanced CV credentials',
        'Priority event access'
      ],
      highlighted: true
    }
  ];

  return (
    <>
      <Helmet>
        <title>Membership - PSS-UOS</title>
        <meta name="description" content="Join the Psychology Society at University of Sussex. Learn about membership benefits, tiers, and how to become a member of our thriving community." />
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
                  Become a member
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Join a vibrant community of psychology students and unlock exclusive benefits, networking opportunities, and academic support.
                </p>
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
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Member benefits</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Membership gives you access to a wide range of opportunities and resources
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                {benefits.map((benefit, index) => (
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
                          <benefit.icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-xl font-semibold">
                          {benefit.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base leading-relaxed">
                          {benefit.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Membership tiers</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Choose the membership level that's right for you
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
                {tiers.map((tier, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className={`h-full flex flex-col ${tier.highlighted ? 'ring-2 ring-primary shadow-lg scale-105' : ''}`}>
                      <CardHeader>
                        {tier.highlighted && (
                          <Badge className="w-fit mb-2">Recommended</Badge>
                        )}
                        <CardTitle className="text-2xl font-bold">
                          {tier.name}
                        </CardTitle>
                        <div className="flex items-baseline gap-2 mt-2">
                          <span className="text-4xl font-bold">{tier.price}</span>
                          <span className="text-muted-foreground">{tier.period}</span>
                        </div>
                        <CardDescription className="mt-2">
                          {tier.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <ul className="space-y-3">
                          {tier.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-start gap-3">
                              <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                              <span className="text-sm leading-relaxed">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                      <CardFooter className="mt-auto">
                        <Button 
                          asChild 
                          className="w-full transition-all duration-200 active:scale-[0.98]"
                          variant={tier.highlighted ? "default" : "outline"}
                        >
                          <Link to="/contact">
                            {tier.name === 'Committee Member' ? 'Apply Now' : 'Join Now'}
                          </Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">How to join</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Becoming a member is quick and easy
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-all duration-300">
                      <CardHeader>
                        <div className="text-6xl font-bold text-primary/20 mb-4" style={{ letterSpacing: '-0.02em' }}>
                          {step.number}
                        </div>
                        <CardTitle className="text-xl font-semibold">
                          {step.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base leading-relaxed">
                          {step.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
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
                  Ready to join?
                </h2>
                <p className="text-lg mb-8 max-w-2xl mx-auto leading-relaxed opacity-90">
                  Start your journey with PSS-UOS today and become part of a supportive community dedicated to psychology excellence.
                </p>
                <Button asChild size="lg" variant="secondary" className="transition-all duration-200 active:scale-[0.98]">
                  <Link to="/contact">Apply for Membership</Link>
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

export default MembershipPage;
