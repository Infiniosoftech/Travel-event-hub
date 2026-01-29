import { useState } from "react";
import { Search, SlidersHorizontal, Grid, List, X } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import EventCard from "@/components/events/EventCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import eventNetworking from "@/assets/event-networking.jpg";
import eventFood from "@/assets/event-food.jpg";
import eventConcert from "@/assets/event-concert.jpg";
import eventWellness from "@/assets/event-wellness.jpg";
import eventTech from "@/assets/event-tech.jpg";

const categories = [
  "All Categories",
  "Music",
  "Food & Drink",
  "Business",
  "Wellness",
  "Technology",
];

const dates = [
  "Any Date",
  "Today",
  "This Week",
  "This Month",
  "Next Month",
];

const allEvents = [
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
  {
    id: "7",
    title: "Acoustic Sessions Night",
    date: "Mar 22, 2026 • 7:30 PM",
    location: "The Listening Room",
    image: eventConcert,
    category: "Music",
  },
  {
    id: "8",
    title: "Wellness & Mindfulness Workshop",
    date: "Mar 28, 2026 • 10:00 AM",
    location: "Zen Studio Downtown",
    image: eventWellness,
    category: "Wellness",
  },
  {
    id: "9",
    title: "Startup Pitch Night",
    date: "Apr 2, 2026 • 5:00 PM",
    location: "Innovation Hub",
    image: eventNetworking,
    category: "Business",
  },
];

const Events = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedDate, setSelectedDate] = useState("Any Date");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const filteredEvents = allEvents.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All Categories" || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const activeFiltersCount = [
    selectedCategory !== "All Categories",
    selectedDate !== "Any Date",
  ].filter(Boolean).length;

  const clearFilters = () => {
    setSelectedCategory("All Categories");
    setSelectedDate("Any Date");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 md:pt-24">
        {/* Page Header */}
        <div className="bg-muted/30 border-b border-border">
          <div className="container-wide py-12 md:py-16">
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Browse Events
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Discover upcoming events in your area. Filter by category, date, or search for something specific.
            </p>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="sticky top-16 md:top-20 z-40 bg-background border-b border-border">
          <div className="container-wide py-4">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 flex items-center gap-3 bg-muted/50 rounded-xl px-4 py-3">
                <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="text-muted-foreground hover:text-foreground">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Desktop Filters */}
              <div className="hidden lg:flex items-center gap-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-muted/50 rounded-xl px-4 py-3 text-foreground border-none outline-none cursor-pointer"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>

                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-muted/50 rounded-xl px-4 py-3 text-foreground border-none outline-none cursor-pointer"
                >
                  {dates.map((date) => (
                    <option key={date} value={date}>{date}</option>
                  ))}
                </select>

                {activeFiltersCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Clear ({activeFiltersCount})
                  </Button>
                )}
              </div>

              {/* Mobile Filter Toggle */}
              <div className="lg:hidden flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex-1 justify-center gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                      {activeFiltersCount}
                    </span>
                  )}
                </Button>

                <div className="flex items-center bg-muted rounded-lg p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={cn(
                      "p-2 rounded-md transition-colors",
                      viewMode === "grid" ? "bg-background shadow-sm" : "text-muted-foreground"
                    )}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={cn(
                      "p-2 rounded-md transition-colors",
                      viewMode === "list" ? "bg-background shadow-sm" : "text-muted-foreground"
                    )}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Desktop View Toggle */}
              <div className="hidden lg:flex items-center bg-muted rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "p-2 rounded-md transition-colors",
                    viewMode === "grid" ? "bg-background shadow-sm" : "text-muted-foreground"
                  )}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "p-2 rounded-md transition-colors",
                    viewMode === "list" ? "bg-background shadow-sm" : "text-muted-foreground"
                  )}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Mobile Filters Dropdown */}
            {showFilters && (
              <div className="lg:hidden mt-4 pt-4 border-t border-border space-y-3 animate-fade-up">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border-none outline-none"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>

                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border-none outline-none"
                >
                  {dates.map((date) => (
                    <option key={date} value={date}>{date}</option>
                  ))}
                </select>

                {activeFiltersCount > 0 && (
                  <Button variant="ghost" className="w-full" onClick={clearFilters}>
                    Clear All Filters
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="container-wide section-spacing">
          {/* Results Count */}
          <div className="mb-8">
            <p className="text-muted-foreground">
              Showing <span className="text-foreground font-medium">{filteredEvents.length}</span> events
            </p>
          </div>

          {/* Events Grid/List */}
          {filteredEvents.length > 0 ? (
            <div className={cn(
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                : "flex flex-col gap-4"
            )}>
              {filteredEvents.map((event, index) => (
                <div
                  key={event.id}
                  className="animate-fade-up opacity-0"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <EventCard {...event} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">No events found matching your criteria.</p>
              <Button variant="outline" onClick={clearFilters}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Events;
