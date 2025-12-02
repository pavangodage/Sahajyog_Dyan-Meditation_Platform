import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Calendar, MapPin, Clock, Users, Search } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  city: string;
  description: string;
  attendees: number;
}

const registrationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .max(255, "Email must be less than 255 characters"),
  phone: z
    .string()
    .trim()
    .min(10, "Phone must be at least 10 digits")
    .max(20, "Phone number must be less than 20 characters"),
});

type RegistrationFormData = z.infer<typeof registrationSchema>;

const Events = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  // form dialog
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
  });

  // fetch events
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/sessions/", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        setEvents(
          data.map((item: any) => ({
            id: item.id,
            title: item.title,
            description: item.description,
            date: item.date,
            time: item.time,
            location: item.location || "Online",
            city: item.city || "Unknown",
            attendees: item.attendees || 0,
          }))
        );
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch events:", err);
        setLoading(false);
      });
  }, []);

  const openRegistrationDialog = (event: Event) => {
    setSelectedEvent(event);
    setIsDialogOpen(true);
    reset();
  };

  const onSubmit = async (formData: RegistrationFormData) => {
    if (!selectedEvent) return;

    setIsSubmitting(true);

    try {
      const res = await fetch(
        `http://127.0.0.1:8000/api/sessions/${selectedEvent.id}/register/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(formData),
        }
      );

      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }

      const data = await res.json();

      toast({
        title: "Registration Successful!",
        description:
          data.message ||
          `You have been registered for ${selectedEvent.title}.`,
      });

      // instantly update attendee count
      setEvents((prevEvents) =>
        prevEvents.map((event) =>
          event.id === selectedEvent.id
            ? { ...event, attendees: data.attendees }
            : event
        )
      );

      setIsDialogOpen(false);
      reset();
      setSelectedEvent(null);
    } catch (err) {
      console.error("Registration error:", err);
      toast({
        title: "Registration Failed",
        description:
          "There was an issue submitting your form. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredEvents = events.filter(
    (event) =>
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <section className="bg-gradient-to-b from-primary/5 to-background py-20">
          <div className="container mx-auto px-4 text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Upcoming{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Events
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Join our meditation sessions, workshops, and spiritual gatherings
            </p>
          </div>
        </section>

        <section className="py-12 bg-card">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by event name, city, or location..."
                className="pl-10 py-6 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Event List */}
        <section className="py-12 bg-gradient-to-b from-background to-primary/5">
          <div className="container mx-auto px-4">
            {loading ? (
              <p className="text-center py-20 text-muted-foreground">
                Loading events...
              </p>
            ) : filteredEvents.length === 0 ? (
              <p className="text-center py-20 text-xl text-muted-foreground">
                No events found.
              </p>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
                {filteredEvents.map((event) => (
                  <Card
                    key={event.id}
                    className="p-6 hover:shadow-lg transition-all transform hover:scale-[1.02] border-border"
                  >
                    <h3 className="text-2xl font-bold mb-4 text-primary">
                      {event.title}
                    </h3>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <p>{formatDate(event.date)}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                        <p>{event.time}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p>{event.location}</p>
                          <p className="font-medium text-primary">
                            {event.city}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Users className="h-5 w-5 text-muted-foreground" />
                        <p>{event.attendees} attendees registered</p>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4">
                      {event.description}
                    </p>

                    <Button
                      onClick={() => openRegistrationDialog(event)}
                      className="w-full"
                    >
                      Register Now
                    </Button>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      {/* Registration Form Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Register for Event</DialogTitle>
            <DialogDescription>
              {selectedEvent &&
                `Complete your registration for ${selectedEvent.title}`}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* name */}
            <div>
              <Label>Full Name *</Label>
              <Input
                placeholder="Enter your name"
                {...register("name")}
                className={errors.name ? "border-destructive" : ""}
              />
              {errors.name && (
                <p className="text-destructive text-sm">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* email */}
            <div>
              <Label>Email *</Label>
              <Input
                placeholder="your.email@example.com"
                {...register("email")}
                className={errors.email ? "border-destructive" : ""}
              />
              {errors.email && (
                <p className="text-destructive text-sm">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* phone */}
            <div>
              <Label>Phone Number *</Label>
              <Input
                placeholder="+1 (555) 000-0000"
                {...register("phone")}
                className={errors.phone ? "border-destructive" : ""}
              />
              {errors.phone && (
                <p className="text-destructive text-sm">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                disabled={isSubmitting}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                {isSubmitting ? "Registering..." : "Complete Registration"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Events;
