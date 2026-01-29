import { useState } from "react";
import { Check, ArrowLeft, ArrowRight, Calendar, MapPin, Tag, FileText, Image, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, name: "Basic Info", icon: FileText },
  { id: 2, name: "Date & Location", icon: MapPin },
  { id: 3, name: "Details", icon: Tag },
  { id: 4, name: "Review", icon: Check },
];

const categories = [
  "Music & Concerts",
  "Food & Drink",
  "Business & Networking",
  "Wellness & Fitness",
  "Technology",
  "Arts & Culture",
  "Sports",
  "Education",
  "Other",
];

const SubmitEvent = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    date: "",
    time: "",
    endDate: "",
    endTime: "",
    venue: "",
    address: "",
    city: "",
    ticketType: "free",
    ticketPrice: "",
    capacity: "",
    organizerName: "",
    organizerEmail: "",
    website: "",
  });

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = () => {
    // Handle form submission
    console.log("Submitting event:", formData);
    alert("Event submitted successfully! (Demo only)");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 md:pt-24">
        {/* Page Header */}
        <div className="bg-muted/30 border-b border-border">
          <div className="container-wide py-12 md:py-16">
            <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Submit Your Event
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Share your event with thousands of potential attendees. Fill out the form below to get started.
            </p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="border-b border-border">
          <div className="container-wide py-6">
            <div className="flex items-center justify-between max-w-3xl mx-auto">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        "w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-200",
                        currentStep > step.id
                          ? "bg-primary text-primary-foreground"
                          : currentStep === step.id
                          ? "bg-primary text-primary-foreground shadow-lg"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {currentStep > step.id ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <step.icon className="w-5 h-5" />
                      )}
                    </div>
                    <span className={cn(
                      "text-xs md:text-sm mt-2 font-medium hidden sm:block",
                      currentStep >= step.id ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {step.name}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={cn(
                      "h-0.5 w-8 md:w-16 lg:w-24 mx-2 md:mx-4 transition-colors",
                      currentStep > step.id ? "bg-primary" : "bg-border"
                    )} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="container-wide section-spacing">
          <div className="max-w-2xl mx-auto">
            {/* Step 1: Basic Info */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-fade-up">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => updateFormData("title", e.target.value)}
                    placeholder="Give your event a clear, catchy name"
                    className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => updateFormData("category", e.target.value)}
                    className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none cursor-pointer"
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => updateFormData("description", e.target.value)}
                    placeholder="Tell attendees what your event is about, what they can expect, and why they should attend..."
                    rows={5}
                    className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Event Image
                  </label>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                    <Image className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground text-sm">
                      Drag and drop an image, or click to browse
                    </p>
                    <p className="text-muted-foreground/60 text-xs mt-1">
                      Recommended: 1200x630px, max 5MB
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Date & Location */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-fade-up">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Start Date *
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => updateFormData("date", e.target.value)}
                      className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Start Time *
                    </label>
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) => updateFormData("time", e.target.value)}
                      className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => updateFormData("endDate", e.target.value)}
                      className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      End Time
                    </label>
                    <input
                      type="time"
                      value={formData.endTime}
                      onChange={(e) => updateFormData("endTime", e.target.value)}
                      className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Venue Name *
                  </label>
                  <input
                    type="text"
                    value={formData.venue}
                    onChange={(e) => updateFormData("venue", e.target.value)}
                    placeholder="e.g., Central Park, The Grand Ballroom"
                    className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => updateFormData("address", e.target.value)}
                    placeholder="123 Event Street"
                    className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => updateFormData("city", e.target.value)}
                    placeholder="New York, NY"
                    className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Details */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-fade-up">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">
                    Ticket Type *
                  </label>
                  <div className="flex gap-4">
                    {["free", "paid"].map((type) => (
                      <button
                        key={type}
                        onClick={() => updateFormData("ticketType", type)}
                        className={cn(
                          "flex-1 py-3 px-4 rounded-xl border-2 font-medium transition-all capitalize",
                          formData.ticketType === type
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border text-muted-foreground hover:border-primary/50"
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {formData.ticketType === "paid" && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Ticket Price ($)
                    </label>
                    <input
                      type="number"
                      value={formData.ticketPrice}
                      onChange={(e) => updateFormData("ticketPrice", e.target.value)}
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Capacity (optional)
                  </label>
                  <input
                    type="number"
                    value={formData.capacity}
                    onChange={(e) => updateFormData("capacity", e.target.value)}
                    placeholder="Maximum number of attendees"
                    min="1"
                    className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Organizer Name *
                  </label>
                  <input
                    type="text"
                    value={formData.organizerName}
                    onChange={(e) => updateFormData("organizerName", e.target.value)}
                    placeholder="Your name or organization"
                    className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    value={formData.organizerEmail}
                    onChange={(e) => updateFormData("organizerEmail", e.target.value)}
                    placeholder="hello@example.com"
                    className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Website (optional)
                  </label>
                  <input
                    type="url"
                    value={formData.website}
                    onChange={(e) => updateFormData("website", e.target.value)}
                    placeholder="https://yourevent.com"
                    className="w-full bg-muted/50 rounded-xl px-4 py-3 text-foreground border border-border focus:border-primary outline-none"
                  />
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-fade-up">
                <div className="bg-muted/30 rounded-2xl p-6 border border-border">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                    Review Your Event
                  </h3>
                  
                  <dl className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:justify-between py-3 border-b border-border">
                      <dt className="text-muted-foreground text-sm">Title</dt>
                      <dd className="text-foreground font-medium">{formData.title || "—"}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between py-3 border-b border-border">
                      <dt className="text-muted-foreground text-sm">Category</dt>
                      <dd className="text-foreground font-medium">{formData.category || "—"}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between py-3 border-b border-border">
                      <dt className="text-muted-foreground text-sm">Date & Time</dt>
                      <dd className="text-foreground font-medium">
                        {formData.date && formData.time ? `${formData.date} at ${formData.time}` : "—"}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between py-3 border-b border-border">
                      <dt className="text-muted-foreground text-sm">Location</dt>
                      <dd className="text-foreground font-medium">
                        {formData.venue ? `${formData.venue}, ${formData.city}` : "—"}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between py-3 border-b border-border">
                      <dt className="text-muted-foreground text-sm">Ticket</dt>
                      <dd className="text-foreground font-medium">
                        {formData.ticketType === "free" ? "Free" : `$${formData.ticketPrice || "0"}`}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between py-3">
                      <dt className="text-muted-foreground text-sm">Organizer</dt>
                      <dd className="text-foreground font-medium">{formData.organizerName || "—"}</dd>
                    </div>
                  </dl>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                  <p className="text-sm text-foreground">
                    By submitting this event, you agree to our Terms of Service and confirm that all information provided is accurate.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
              <Button
                variant="ghost"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>

              {currentStep < 4 ? (
                <Button variant="hero" size="lg" onClick={nextStep} className="gap-2">
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button variant="hero" size="lg" onClick={handleSubmit} className="gap-2">
                  Submit Event
                  <Check className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SubmitEvent;
