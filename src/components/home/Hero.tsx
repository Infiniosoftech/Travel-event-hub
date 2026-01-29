import { Search, Calendar, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-events.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Events background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-wide text-center text-primary-foreground py-20">
        <div className="max-w-4xl mx-auto">
          {/* Tagline */}
          <p className="text-primary-foreground/80 text-sm md:text-base font-medium tracking-wider uppercase mb-6 animate-fade-up opacity-0 stagger-1">
            Discover • Experience • Connect
          </p>

          {/* Headline */}
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-up opacity-0 stagger-2 text-balance">
            Find Experiences That <br className="hidden md:block" />
            <span className="text-primary">Move You</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 animate-fade-up opacity-0 stagger-3">
            Explore curated events near you — from intimate gatherings to grand celebrations. Your next unforgettable moment awaits.
          </p>

          {/* Search Bar */}
          <div className="search-bar bg-background/95 rounded-2xl p-3 md:p-4 max-w-3xl mx-auto animate-fade-up opacity-0 stagger-4">
            <div className="flex flex-col md:flex-row gap-3">
              {/* Keyword Search */}
              <div className="flex-1 flex items-center gap-3 bg-muted/50 rounded-xl px-4 py-3">
                <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search events..."
                  className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground text-sm md:text-base"
                />
              </div>

              {/* Category Select */}
              <div className="flex items-center gap-3 bg-muted/50 rounded-xl px-4 py-3 md:w-48">
                <Tag className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                <select className="flex-1 bg-transparent border-none outline-none text-foreground text-sm md:text-base appearance-none cursor-pointer">
                  <option value="">All Categories</option>
                  <option value="music">Music</option>
                  <option value="food">Food & Drink</option>
                  <option value="business">Business</option>
                  <option value="wellness">Wellness</option>
                  <option value="tech">Technology</option>
                </select>
              </div>

              {/* Date Select */}
              <div className="flex items-center gap-3 bg-muted/50 rounded-xl px-4 py-3 md:w-44">
                <Calendar className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                <select className="flex-1 bg-transparent border-none outline-none text-foreground text-sm md:text-base appearance-none cursor-pointer">
                  <option value="">Any Date</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>

              {/* Search Button */}
              <Button variant="hero" size="lg" className="md:px-8" asChild>
                <Link to="/events">Search</Link>
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-12 animate-fade-up opacity-0" style={{ animationDelay: "0.5s" }}>
            {[
              { value: "500+", label: "Events" },
              { value: "50+", label: "Categories" },
              { value: "10K+", label: "Attendees" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary-foreground">{stat.value}</div>
                <div className="text-sm text-primary-foreground/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-1">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
