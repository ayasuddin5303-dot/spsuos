
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const EventCard = ({ event, index = 0 }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const isPastEvent = new Date(event.date) < new Date();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="h-full flex flex-col hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        <CardHeader>
          <div className="flex items-start justify-between gap-3 mb-2">
            <Badge variant={isPastEvent ? "secondary" : "default"} className="shrink-0">
              {isPastEvent ? "Past Event" : "Upcoming"}
            </Badge>
            {event.capacity && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{event.attendees || 0}/{event.capacity}</span>
              </div>
            )}
          </div>
          <CardTitle className="text-xl font-semibold leading-snug">
            {event.title}
          </CardTitle>
          <CardDescription className="flex flex-col gap-2 mt-2">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(event.date)}</span>
            </div>
            {event.location && (
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4" />
                <span>{event.location}</span>
              </div>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm leading-relaxed">{event.description}</p>
        </CardContent>
        <CardFooter className="mt-auto">
          <Button 
            className="w-full transition-all duration-200 active:scale-[0.98]"
            variant={isPastEvent ? "outline" : "default"}
            disabled={isPastEvent || (event.capacity && event.attendees >= event.capacity)}
          >
            {isPastEvent ? "View Details" : event.capacity && event.attendees >= event.capacity ? "Event Full" : "Register Now"}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

export default EventCard;
