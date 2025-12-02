// import { useState } from "react";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import { Card } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

// interface Testimonial {
//   id: number;
//   name: string;
//   location: string;
//   image: string;
//   quote: string;
//   experience: string;
// }

// const testimonials: Testimonial[] = [
//   {
//     id: 1,
//     name: "Priya Sharma",
//     location: "Mumbai, India",
//     image: "https://i.pravatar.cc/150?img=1",
//     quote:
//       "Sahaja Yoga has completely transformed my life. The peace and clarity I've found is beyond words.",
//     experience:
//       "I started practicing meditation 3 years ago when I was going through a stressful period in my life. The techniques I learned have helped me maintain inner balance and joy every day.",
//   },
//   {
//     id: 2,
//     name: "Rajesh Kumar",
//     location: "Delhi, India",
//     image: "https://i.pravatar.cc/150?img=12",
//     quote:
//       "The Self-Realization experience was profound. I finally understood what true peace means.",
//     experience:
//       "As a busy professional, I was skeptical at first. But after experiencing my Self-Realization, I realized this was exactly what I needed. Now I meditate daily and feel more focused and calm.",
//   },
//   {
//     id: 3,
//     name: "Anita Desai",
//     location: "Bangalore, India",
//     image: "https://i.pravatar.cc/150?img=5",
//     quote:
//       "Learning about the chakras helped me understand myself better and heal from within.",
//     experience:
//       "The knowledge of the subtle system and chakras has given me insights into my own personality and helped me overcome many emotional challenges. I'm grateful for this practice.",
//   },
//   {
//     id: 4,
//     name: "Vikram Patel",
//     location: "Chennai, India",
//     image: "https://i.pravatar.cc/150?img=8",
//     quote:
//       "The collective meditation sessions create such a powerful and peaceful atmosphere.",
//     experience:
//       "Meeting like-minded people in the collective sessions has been wonderful. The energy and support from the group amplifies the meditation experience tremendously.",
//   },
//   {
//     id: 5,
//     name: "Meera Reddy",
//     location: "Hyderabad, India",
//     image: "https://i.pravatar.cc/150?img=9",
//     quote:
//       "This meditation practice has helped me become more patient and loving towards others.",
//     experience:
//       "I've noticed significant changes in how I relate to people. I'm more understanding, less reactive, and genuinely happier. My family has noticed the positive change too.",
//   },
//   {
//     id: 6,
//     name: "Arjun Malhotra",
//     location: "Pune, India",
//     image: "https://i.pravatar.cc/150?img=13",
//     quote:
//       "The breathing techniques and meditation have improved my health and wellbeing remarkably.",
//     experience:
//       "I had been struggling with anxiety and sleep issues. Regular meditation practice has helped me overcome these challenges naturally. I sleep better and feel more energetic.",
//   },
// ];

// const Testimonials = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const currentTestimonial = testimonials[currentIndex];

//   const nextTestimonial = () => {
//     setCurrentIndex((prev) => (prev + 1) % testimonials.length);
//   };

//   const prevTestimonial = () => {
//     setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
//   };

//   return (
//     <div className="min-h-screen">
//       <Navbar />
//       <main className="pt-20">
//         {/* Hero Section */}
//         <section className="gradient-peaceful py-20">
//           <div className="container mx-auto px-4 text-center animate-fade-in-up">
//             <h1 className="text-5xl md:text-6xl font-bold mb-6">
//               Success{" "}
//               <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
//                 Stories
//               </span>
//             </h1>
//             <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//               Read how Sahaja Yoga meditation has transformed lives across the world
//             </p>
//           </div>
//         </section>

//         {/* Featured Testimonial Carousel */}
//         <section className="py-20 bg-card">
//           <div className="container mx-auto px-4 max-w-4xl">
//             <Card className="p-8 md:p-12 shadow-glow animate-fade-in">
//               <div className="flex flex-col items-center text-center">
//                 <Quote className="h-12 w-12 text-primary mb-6" />
//                 <img
//                   src={currentTestimonial.image}
//                   alt={currentTestimonial.name}
//                   className="w-24 h-24 rounded-full mb-6 border-4 border-primary shadow-soft"
//                 />
//                 <blockquote className="text-2xl md:text-3xl font-medium mb-6 text-foreground leading-relaxed">
//                   "{currentTestimonial.quote}"
//                 </blockquote>
//                 <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
//                   {currentTestimonial.experience}
//                 </p>
//                 <div className="mb-8">
//                   <p className="font-semibold text-lg">{currentTestimonial.name}</p>
//                   <p className="text-muted-foreground">{currentTestimonial.location}</p>
//                 </div>

//                 <div className="flex items-center gap-4">
//                   <Button
//                     variant="outline"
//                     size="icon"
//                     onClick={prevTestimonial}
//                     className="hover:bg-primary hover:text-primary-foreground transition-smooth"
//                     aria-label="Previous testimonial"
//                   >
//                     <ChevronLeft className="h-5 w-5" />
//                   </Button>

//                   <div className="flex gap-2">
//                     {testimonials.map((_, index) => (
//                       <button
//                         key={index}
//                         onClick={() => setCurrentIndex(index)}
//                         className={`w-2 h-2 rounded-full transition-smooth ${
//                           index === currentIndex
//                             ? "bg-primary w-8"
//                             : "bg-muted-foreground/30"
//                         }`}
//                         aria-label={`Go to testimonial ${index + 1}`}
//                       />
//                     ))}
//                   </div>

//                   <Button
//                     variant="outline"
//                     size="icon"
//                     onClick={nextTestimonial}
//                     className="hover:bg-primary hover:text-primary-foreground transition-smooth"
//                     aria-label="Next testimonial"
//                   >
//                     <ChevronRight className="h-5 w-5" />
//                   </Button>
//                 </div>
//               </div>
//             </Card>
//           </div>
//         </section>

//         {/* All Testimonials Grid */}
//         <section className="py-20 gradient-peaceful">
//           <div className="container mx-auto px-4">
//             <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
//               More Testimonials
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
//               {testimonials.map((testimonial, index) => (
//                 <Card
//                   key={testimonial.id}
//                   className="p-6 hover:shadow-glow transition-smooth hover:scale-105 animate-fade-in"
//                   style={{ animationDelay: `${index * 0.1}s` }}
//                 >
//                   <div className="flex flex-col items-center text-center space-y-4">
//                     <img
//                       src={testimonial.image}
//                       alt={testimonial.name}
//                       className="w-20 h-20 rounded-full border-2 border-primary"
//                     />
//                     <Quote className="h-8 w-8 text-primary/50" />
//                     <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
//                     <div>
//                       <p className="font-semibold">{testimonial.name}</p>
//                       <p className="text-sm text-muted-foreground">{testimonial.location}</p>
//                     </div>
//                   </div>
//                 </Card>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* CTA Section */}
//         <section className="py-20 bg-card">
//           <div className="container mx-auto px-4 text-center">
//             <h2 className="text-3xl md:text-4xl font-bold mb-6">
//               Start Your Journey Today
//             </h2>
//             <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
//               Join thousands of people who have found inner peace and spiritual
//               growth through Sahaja Yoga meditation
//             </p>
//             <Button
//               size="lg"
//               className="shadow-glow hover:scale-105 transition-smooth"
//               asChild
//             >
//               <a href="/self-realisation">Experience Self-Realization</a>
//             </Button>
//           </div>
//         </section>
//       </main>
//       <Footer />
//     </div>
//   );
// };

// export default Testimonials;







import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote, User, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import DummyProfile from "@/assets/image.png";
import {AuthContext} from "../pages/AuthContext"
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

interface Testimonial {
  id: number;
  name: string;
  location: string;
  image: string;
  quote: string;
  experience: string;
}

interface Feedback {
  id: number;
  name: string;
  message: string;
}

const testimonials: Testimonial[] = [
  // ... your existing testimonials
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [feedbackData, setFeedbackData] = useState({ name: "", message: "" });
  const { toast } = useToast();
  const currentTestimonial = testimonials[currentIndex];
  const { isLogin } = useContext(AuthContext); 
  const navigate = useNavigate();

  
  useEffect(()=>{
    if(!isLogin){
        navigate("/login");
    }
  },[])


  // Fetch existing feedbacks from backend on page load
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/feedback/")
      .then((res) => res.json())
      .then((data) => setFeedbacks(data))
      .catch((err) => console.error("Failed to fetch feedbacks:", err));
  }, []);

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!feedbackData.name || !feedbackData.message) {
      toast({ title: "Error", description: "Fill in all fields", variant: "destructive" });
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/api/feedback/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(feedbackData),
      });

      if (!response.ok) throw new Error("Failed to submit feedback");

      const newFeedback = await response.json();
      setFeedbacks((prev) => [newFeedback, ...prev]); // immediately display new feedback
      setFeedbackData({ name: "", message: "" });

      toast({ title: "Feedback Submitted!", description: "Thank you for your feedback." });
    } catch (error) {
      toast({ title: "Error", description: "Could not submit feedback", variant: "destructive" });
      console.error(error);
    }
  };



  const nextTestimonial = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero & Testimonials sections (unchanged) */}
        {/* ... existing code for hero and carousel ... */}

        {/* Feedback Form */}
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Give Your Feedback</h2>
            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <User className="h-4 w-4 text-primary" /> Name
                </label>
                <Input
                  type="text"
                  placeholder="Your name"
                  value={feedbackData.name}
                  onChange={(e) => setFeedbackData({ ...feedbackData, name: e.target.value })}
                  className="transition-smooth focus:shadow-soft"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-primary" /> Feedback
                </label>
                <Textarea
                  placeholder="Your feedback..."
                  rows={4}
                  value={feedbackData.message}
                  onChange={(e) => setFeedbackData({ ...feedbackData, message: e.target.value })}
                  className="transition-smooth focus:shadow-soft resize-none"
                />
              </div>
              <Button type="submit" size="lg" className="w-full shadow-glow hover:scale-105 transition-smooth">
                Submit Feedback
              </Button>
            </form>
          </div>
        </section>

<section className="py-20 gradient-peaceful">
  <div className="container mx-auto px-4 max-w-5xl">
    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">User Feedback</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {feedbacks.length === 0 && (
        <p className="text-center text-muted-foreground text-lg">No feedback yet. Be the first!</p>
      )}
      {feedbacks.map((fb) => (
        <Card
          key={fb.id}
          className="p-6 md:p-8 hover:shadow-glow transition-smooth flex items-start gap-6"
        >
          <img
            src={DummyProfile} // dummy avatar
            alt={fb.name}
            className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-primary"
          />
          <div>
            <p className="font-semibold text-lg md:text-xl">{fb.name}</p>
            <p className="text-muted-foreground text-md md:text-lg">{fb.message}</p>
          </div>
        </Card>
      ))}
    </div>
  </div>
</section>


      </main>
      <Footer />
    </div>
  );
};

export default Testimonials;


