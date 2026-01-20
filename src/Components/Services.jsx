import React, { useState } from "react";

function Services() {
  const initialServices = [
    { id: 1, title: "Cardiology", icon: "❤️", colorBg: "bg-red-100", colorText: "text-red-500", description: "Expert heart care with advanced diagnostic and treatment services." },
    { id: 2, title: "Neurology", icon: "📈", colorBg: "bg-purple-100", colorText: "text-purple-500", description: "Specialized care for brain and nervous system conditions." },
    { id: 3, title: "Pediatrics", icon: "👨‍👩‍👧", colorBg: "bg-blue-100", colorText: "text-blue-500", description: "Compassionate care for infants, children, and adolescents." },
    { id: 4, title: "Emergency", icon: "📞", colorBg: "bg-orange-100", colorText: "text-orange-500", description: "24/7 emergency services with rapid response teams." },
  ];

  const moreServices = [
    { id: 5, title: "Surgery", icon: "🏥", colorBg: "bg-green-100", colorText: "text-green-500", description: "State-of-the-art surgical procedures available." },
    { id: 6, title: "Pharmacy", icon: "💊", colorBg: "bg-yellow-100", colorText: "text-yellow-500", description: "All your prescribed medications available on site." },
    { id: 7, title: "Diagnostics", icon: "🧪", colorBg: "bg-pink-100", colorText: "text-pink-500", description: "Advanced lab and imaging services." },
    { id: 8, title: "Consultation", icon: "🩺", colorBg: "bg-indigo-100", colorText: "text-indigo-500", description: "Expert consultation from our specialized doctors." },
  ];

  const [showAll, setShowAll] = useState(false);

  // Determine which services to show
  const displayedServices = showAll ? [...initialServices, ...moreServices] : initialServices;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive medical services tailored to your healthcare needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedServices.map((service) => (
            <div key={service.id} className="border rounded-2xl p-8 hover:shadow-lg transition relative">
              <div className={`w-14 h-14 ${service.colorBg} ${service.colorText} rounded-xl flex items-center justify-center mb-6 text-2xl`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </div>
          ))}
        </div>

        {/* View All / Less Button */}
        <div className="mt-14 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-6 py-3 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition"
          >
            {showAll ? "View Less Services ↑" : "View All Services →"}
          </button>
        </div>

      </div>
    </section>
  );
}

export default Services;
