 import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedService = location.state?.service || "";
  const selectedSubService = location.state?.subService || "";

  const [step, setStep] = useState(selectedService ? 2 : 1);

  const [formData, setFormData] = useState({
    service: selectedService,
    subService: selectedSubService,
    date: "",
    time: "",
    name: "",
    phone: "",
  });

  const [bookingId, setBookingId] = useState("");

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"
  ];

  const handleNext = () => {
    if (step === 3) {
      const id = "BK" + Math.floor(100000 + Math.random() * 900000);
      setBookingId(id);
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => setStep((prev) => prev - 1);

  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4">

      <div className="max-w-2xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Book Service</h1>
          <p className="text-gray-500 text-sm">
            Complete your booking in 3 simple steps
          </p>
        </div>

        {/* ✅ STEPPER */}
        <div className="flex justify-between mb-8 text-sm">
          {["Service", "Schedule", "Details"].map((label, i) => (
            <div key={i} className="flex-1 text-center">
              <div
                className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center mb-1
                ${step >= i + 1 ? "bg-indigo-500 text-white" : "bg-gray-200"}`}
              >
                {i + 1}
              </div>
              <p className={step >= i + 1 ? "text-indigo-600 font-medium" : "text-gray-400"}>
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* CARD */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border">

          {/* STEP 1 */}
          {step === 1 && (
            <div>
              <h2 className="font-semibold mb-4">Select Service</h2>

              {["Home Cleaning", "Plumbing", "Electrician"].map((s) => (
                <button
                  key={s}
                  onClick={() => setFormData({ ...formData, service: s })}
                  className={`w-full p-3 mb-2 border rounded-xl text-left transition
                  ${formData.service === s ? "border-indigo-500 bg-indigo-50" : ""}`}
                >
                  {s}
                </button>
              ))}

              <Button onClick={handleNext} disabled={!formData.service}>
                Continue
              </Button>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div>
              <h2 className="font-semibold mb-4">Select Date & Time</h2>

              <input
                type="date"
                className="w-full border p-2 rounded-xl mb-4"
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
              />

              {/* ✅ TIME SLOTS */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() =>
                      setFormData({ ...formData, time: slot })
                    }
                    className={`p-2 border rounded-xl text-sm
                    ${formData.time === slot ? "bg-indigo-500 text-white" : ""}`}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <Button variant="secondary" onClick={handleBack}>
                  Back
                </Button>

                <Button
                  onClick={handleNext}
                  disabled={!formData.date || !formData.time}
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div>
              <h2 className="font-semibold mb-4">Your Details</h2>

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border p-2 rounded-xl mb-3"
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <input
                type="tel"
                placeholder="Phone"
                className="w-full border p-2 rounded-xl mb-4"
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />

              <div className="flex gap-2">
                <Button variant="secondary" onClick={handleBack}>
                  Back
                </Button>

                <Button
                  onClick={handleNext}
                  disabled={!formData.name || !formData.phone}
                >
                  Confirm Booking
                </Button>
              </div>
            </div>
          )}

          {/* SUCCESS */}
          {step === 4 && (
            <div className="text-center py-6">

              <div className="text-5xl mb-4">🎉</div>

              <h2 className="text-green-600 text-2xl font-bold mb-2">
                Booking Confirmed
              </h2>

              <p className="text-gray-500 mb-4">
                Your service has been successfully scheduled.
              </p>

              <div className="bg-gray-50 p-4 rounded-xl text-left mb-6">
                <p><strong>ID:</strong> {bookingId}</p>
                <p>{formData.service}</p>
                <p>{formData.date} • {formData.time}</p>
              </div>

              <Button onClick={() => navigate("/")}>
                Go Home
              </Button>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default Booking;