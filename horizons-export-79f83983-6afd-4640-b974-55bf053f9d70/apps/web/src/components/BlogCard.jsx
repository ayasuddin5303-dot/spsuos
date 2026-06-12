
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const BlogCard = ({ post, index = 0 }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="h-full flex flex-col hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        <CardHeader>
          {post.category && (
            <Badge variant="secondary" className="w-fit mb-2">
              {post.category}
            </Badge>
          )}
          <CardTitle className="text-xl font-semibold leading-snug">
            {post.title}
          </CardTitle>
          <CardDescription className="flex flex-wrap items-center gap-3 mt-2">
            <div className="flex items-center gap-1.5 text-sm">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(post.date)}</span>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
        </CardContent>
        <CardFooter className="mt-auto">
          <Button 
            variant="ghost" 
            className="w-full justify-between group transition-all duration-200 active:scale-[0.98]"
          >
            Read More
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default BlogCard;
