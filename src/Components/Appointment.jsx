import { useState } from "react";

export default function Appointment() {
  const steps = ["Department", "Doctor", "Date & Time", "Details"];
  const [activeStep, setActiveStep] = useState(0);
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  const departments = [
    { id: 1, name: "Cardiology", icon: "❤️" },
    { id: 2, name: "Neurology", icon: "🧠" },
    { id: 3, name: "Pediatrics", icon: "👶" },
    { id: 4, name: "Orthopedics", icon: "🦴" },
    { id: 5, name: "Dermatology", icon: "🧴" },
    { id: 6, name: "General Surgery", icon: "🏥" },
  ];

  return (
    <section className="w-full">
      {/* Header */}
      <div className="bg-blue-600 text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Book an Appointment</h1>
        <p className="text-lg opacity-90">
          Schedule your visit with our expert doctors in just a few steps
        </p>
      </div>

      {/* Stepper */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex justify-between mb-16">
          {steps.map((step, index) => (
            <div key={step} className="flex flex-col items-center w-1/4">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold
                ${activeStep === index ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"}`}
              >
                {index + 1}
              </div>
              <p
                className={`mt-2 font-medium ${
                  activeStep === index ? "text-blue-600" : "text-gray-600"
                }`}
              >
                {step}
              </p>
            </div>
          ))}
        </div>

        {/* STEP 1: CHOOSE DEPARTMENT */}
        {activeStep === 0 && (
          <>
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Choose Department
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {departments.map((dept) => (
                <div
                  key={dept.id}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`cursor-pointer border rounded-2xl p-8 text-center transition
                  ${
                    selectedDepartment?.id === dept.id
                      ? "border-blue-600 shadow-lg"
                      : "hover:shadow-lg"
                  }`}
                >
                  <div className="text-4xl mb-4">{dept.icon}</div>
                  <h3 className="text-xl font-semibold">{dept.name}</h3>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button
                disabled={!selectedDepartment}
                onClick={() => setActiveStep(1)}
                className={`px-8 py-3 rounded-lg font-semibold transition
                ${
                  selectedDepartment
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Continue →
              </button>
            </div>
          </>
        )}

        {/* NEXT STEPS PLACEHOLDER */}
        {activeStep === 1 && (
          <div className="text-center">
            <h2 className="text-3xl font-bold">
              Select Doctor ({selectedDepartment?.name})
            </h2>
          </div>
        )}
      </div>
    </section>
  );
}
