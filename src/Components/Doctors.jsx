import { useState } from "react";
import dr1 from "../assets/dr1.jpg";
import dr2 from "../assets/dr2.jpg";
// import dr3 from "../assets/dr3.jpg";
import dr4 from "../assets/dr4.jpg";
import dr5 from "../assets/dr5.jpg";
import dr6 from "../assets/dr6.jpg";


export default function DoctorsSection() {
  const doctors = [
  { id: 1, name: "Dr. Sarah Johnson", specialty: "Cardiology", image: dr1 },
  { id: 2, name: "Dr. Michael Chen", specialty: "Neurology", image: dr2 },
  { id: 3, name: "Dr. Emily Davis", specialty: "Pediatrics", image: dr4 },
  { id: 4, name: "Dr. Ahmed Ali", specialty: "Orthopedics", image: dr4 },
  { id: 5, name: "Dr. Fatima Noor", specialty: "Dermatology", image: dr5 },
  { id: 6, name: "Dr. John Smith", specialty: "General Surgery", image: dr2 },
];
  const [showAll, setShowAll] = useState(false);

  const visibleDoctors = showAll ? doctors : doctors.slice(0, 4);

  const bookAppointment = (doctorName) => {
    alert(`Booking appointment with ${doctorName}`);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl font-bold text-gray-900">
          Our Medical Specialists
        </h2>
        <p className="text-gray-600 mt-2">
          Book appointments with our experienced doctors
        </p>
      </div>

      {/* Doctor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {visibleDoctors.map((doctor) => (
          <div
            key={doctor.id}
            className="rounded-2xl overflow-hidden shadow hover:shadow-lg transition bg-white"
          >
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-full h-72 object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {doctor.name}
              </h3>
              <p className="text-blue-600 font-medium mb-4">
                {doctor.specialty}
              </p>

              {/* Book Button */}
              <button
                onClick={() => bookAppointment(doctor.name)}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
              >
                Book Appointment
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="mt-14 text-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="inline-flex items-center gap-2 px-6 py-3 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition"
        >
          {showAll ? "See Less Doctors ↑" : "View All Doctors →"}
        </button>
      </div>
      </div>
    </section>
  );
}
