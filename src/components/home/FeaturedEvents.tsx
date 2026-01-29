import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import EventCard from "@/components/events/EventCard";
import { cn } from "@/lib/utils";

import eventNetworking from "@/assets/event-networking.jpg";
import eventFood from "@/assets/event-food.jpg";
import eventConcert from "@/assets/event-concert.jpg";
import eventWellness from "@/assets/event-wellness.jpg";
import eventTech from "@/assets/event-tech.jpg";

const categories = [
  "All",
  "Music",
  "Food & Drink",
  "Business",
  "Wellness",
  "Technology",
];

const events = [
  {
    id: "1",
    title: "Skyline Networking Mixer",
    date: "Feb 15, 2026 • 6:00 PM",
    location: "Rooftop Terrace, Manhattan",
    image: eventNetworking,
    category: "Business",
  },
  {
    id: "2",
    title: "Artisan Food & Wine Festival",
    date: "Feb 22, 2026 • 12:00 PM",
    location: "Central Park Gardens",
    image: eventFood,
    category: "Food & Drink",
  },
  {
    id: "3",
    title: "Jazz Under the Stars",
    date: "Feb 28, 2026 • 8:00 PM",
    location: "Blue Note Jazz Club",
    image: eventConcert,
    category: "Music",
  },
  {
    id: "4",
    title: "Sunrise Yoga Retreat",
    date: "Mar 5, 2026 • 6:00 AM",
    location: "Hilltop Wellness Center",
    image: eventWellness,
    category: "Wellness",
  },
  {
    id: "5",
    title: "Tech Innovation Summit 2026",
    date: "Mar 12, 2026 • 9:00 AM",
    location: "Convention Center",
    image: eventTech,
    category: "Technology",
  },
  {
    id: "6",
    title: "Gourmet Street Food Festival",
    date: "Mar 18, 2026 • 11:00 AM",
    location: "Brooklyn Waterfront",
    image: eventFood,
    category: "Food & Drink",
  },
];

const FeaturedEvents = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredEvents = activeCategory === "All"
    ? events
    : events.filter((event) => event.category === activeCategory);

  return (
    <section className="section-spacing bg-background">
      <div className="container-wide">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-3">
            Upcoming Events
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Popular in Your Area
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover handpicked events happening near you. From cultural festivals to exclusive workshops.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200",
                activeCategory === category
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredEvents.map((event, index) => (
            <div
              key={event.id}
              className="animate-fade-up opacity-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <EventCard {...event} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/events" className="gap-2">
              Browse All Events
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedEvents;
