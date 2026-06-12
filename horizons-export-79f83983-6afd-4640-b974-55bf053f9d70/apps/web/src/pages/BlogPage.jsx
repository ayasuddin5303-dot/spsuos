
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import BlogCard from '@/components/BlogCard.jsx';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

const BlogPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const blogPosts = [
    {
      id: 1,
      title: 'Understanding cognitive biases in everyday decision-making',
      excerpt: 'Explore how cognitive biases shape our daily choices and learn strategies to recognize and mitigate their effects on our judgment and behavior.',
      author: 'Anika Bergström',
      date: '2026-06-05',
      category: 'Cognitive Psychology'
    },
    {
      id: 2,
      title: 'The role of neuroplasticity in learning and memory',
      excerpt: "Discover how the brain's ability to reorganize itself plays a crucial role in learning new skills and forming lasting memories throughout our lives.",
      author: 'Elena Kowalski',
      date: '2026-06-01',
      category: 'Neuroscience'
    },
    {
      id: 3,
      title: 'Social media and mental health: What the research tells us',
      excerpt: 'An evidence-based look at the complex relationship between social media use and mental wellbeing, examining both positive and negative impacts.',
      author: 'Raj Patel',
      date: '2026-05-28',
      category: 'Social Psychology'
    },
    {
      id: 4,
      title: 'Attachment theory and adult relationships',
      excerpt: 'Learn how early childhood attachment patterns influence our romantic relationships and interpersonal dynamics in adulthood.',
      author: 'Kwame Asante',
      date: '2026-05-24',
      category: 'Developmental Psychology'
    },
    {
      id: 5,
      title: 'Mindfulness-based interventions for anxiety reduction',
      excerpt: 'Review of recent research on mindfulness practices and their effectiveness in managing anxiety symptoms and improving overall wellbeing.',
      author: 'Maya Chen',
      date: '2026-05-20',
      category: 'Clinical Psychology'
    },
    {
      id: 6,
      title: 'The psychology of motivation in academic settings',
      excerpt: 'Examine different theories of motivation and their practical applications for enhancing student engagement and academic performance.',
      author: 'Lucia Torres',
      date: '2026-05-15',
      category: 'Educational Psychology'
    },
    {
      id: 7,
      title: 'Cultural influences on perception and cognition',
      excerpt: 'Explore how cultural background shapes the way we perceive and process information, with implications for cross-cultural communication.',
      author: 'Anika Bergström',
      date: '2026-05-10',
      category: 'Cross-Cultural Psychology'
    },
    {
      id: 8,
      title: 'Sleep deprivation and cognitive performance',
      excerpt: 'Investigate the impact of insufficient sleep on attention, memory, and decision-making, with practical tips for improving sleep quality.',
      author: 'Elena Kowalski',
      date: '2026-05-05',
      category: 'Cognitive Psychology'
    },
    {
      id: 9,
      title: 'The science of habit formation and behavior change',
      excerpt: 'Understand the psychological mechanisms behind habit formation and evidence-based strategies for creating lasting behavioral changes.',
      author: 'Kwame Asante',
      date: '2026-04-30',
      category: 'Behavioral Psychology'
    }
  ];

  const filteredPosts = blogPosts.filter(post =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Helmet>
        <title>Blog - PSS-UOS</title>
        <meta name="description" content="Read articles and insights on psychology topics written by PSS-UOS members. Explore cognitive psychology, neuroscience, mental health, and more." />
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
                  Blog
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Insights, research summaries, and perspectives on psychology from our community members.
                </p>

                <div className="relative max-w-xl mx-auto">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </motion.div>
            </div>
          </section>

          <section className="section-padding bg-background">
            <div className="container-custom">
              {filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPosts.map((post, index) => (
                    <BlogCard key={post.id} post={post} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                    <Search className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No articles found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search terms
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSearchQuery('')}
                    className="transition-all duration-200 active:scale-[0.98]"
                  >
                    Clear Search
                  </Button>
                </div>
              )}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default BlogPage;
