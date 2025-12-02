import { MapPin, Phone, Mail } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useEffect } from "react";
import { useState } from "react";

// const centers = [
//   {
//     city: "Mumbai",
//     address: "123 Marine Drive, Mumbai, Maharashtra 400001",
//     phone: "+91 22 1234 5678",
//     email: "mumbai@mymeditation.org",
//   },
//   {
//     city: "Delhi",
//     address: "456 Connaught Place, New Delhi, Delhi 110001",
//     phone: "+91 11 2345 6789",
//     email: "delhi@mymeditation.org",
//   },
//   {
//     city: "Bangalore",
//     address: "789 MG Road, Bangalore, Karnataka 560001",
//     phone: "+91 80 3456 7890",
//     email: "bangalore@mymeditation.org",
//   },
//   {
//     city: "Chennai",
//     address: "321 Anna Salai, Chennai, Tamil Nadu 600002",
//     phone: "+91 44 4567 8901",
//     email: "chennai@mymeditation.org",
//   },
//   {
//     city: "Pune",
//     address: "654 FC Road, Pune, Maharashtra 411004",
//     phone: "+91 20 5678 9012",
//     email: "pune@mymeditation.org",
//   },
//   {
//     city: "Hyderabad",
//     address: "987 Banjara Hills, Hyderabad, Telangana 500034",
//     phone: "+91 40 6789 0123",
//     email: "hyderabad@mymeditation.org",
//   },
// ];

const Centers: React.FC = () => {


const [centers, setCenters] = useState([]);

   useEffect(() => {
    fetch("http://127.0.0.1:8000/api/centers/")
      .then((res) => res.json())
      .then((data) => {
        setCenters(data)
        console.log(data);
   })
      .catch((error) => console.log("Error fetching centers:", error));
  }, []); 


  return (
    <section id="centers" className="py-20 gradient-peaceful">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meditation{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Centers
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find a meditation center near you and join our free weekly sessions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {centers.map((center, index) => (
            <Card
              key={center.name}
              className="p-6 hover:shadow-glow transition-transform duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-2xl font-bold mb-4 text-primary">{center.name}</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground">{center.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <a
                    href={`tel:${center.phone}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {center.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <a
                    href={`mailto:${center.email}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {center.email}
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Centers;
