  import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ RECEIVE DATA FROM SERVICES PAGE
  const selectedService = location.state?.service || "";
  const selectedSubService = location.state?.subService || "";

  // ✅ Skip step 1 if already selected
  const [step, setStep] = useState(selectedService ? 2 : 1);

  const [formData, setFormData] = useState({
    service: selectedService,
    subService: selectedSubService, // ✅ IMPORTANT
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    state: "",
    city: "",
    address: "",
  });

  const [bookingId, setBookingId] = useState("");

  const locationData = {
    Gujarat: ["Vadodara", "Ahmedabad", "Surat"],
    Maharashtra: ["Mumbai", "Pune"],
  };

  const handleNext = () => {
    if (step === 3) {
      const id = "BK" + Math.floor(100000 + Math.random() * 900000);
      setBookingId(id);
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => setStep((prev) => prev - 1);

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4">

      <div className="max-w-2xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold">Book Service</h1>
          <p className="text-gray-500 text-sm">
            Complete your booking in few simple steps
          </p>
        </div>

        {/* ✅ SERVICE SUMMARY */}
        {(formData.service || formData.subService) && (
          <div className="bg-white p-4 rounded-xl shadow-sm border mb-6">
            <p className="text-sm text-gray-500">Selected Service</p>

            <h2 className="font-semibold text-lg text-blue-600">
              {formData.service}
              {formData.subService && ` (${formData.subService})`}
            </h2>
          </div>
        )}

        {/* CARD */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border">

          {/* STEP 1 (only if user came directly) */}
          {step === 1 && (
            <div>
              <h2 className="font-semibold mb-4">Select Service</h2>

              {["Home Cleaning", "Plumbing", "Electrician"].map((s) => (
                <button
                  key={s}
                  onClick={() =>
                    setFormData({ ...formData, service: s })
                  }
                  className={`w-full p-3 mb-2 border rounded-lg text-left ${
                    formData.service === s
                      ? "border-blue-500 bg-blue-50"
                      : ""
                  }`}
                >
                  {s}
                </button>
              ))}

              <Button
                onClick={handleNext}
                disabled={!formData.service}
              >
                Continue
              </Button>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div>
              <h2 className="font-semibold mb-4">
                Select Date & Time
              </h2>

              <input
                type="date"
                className="w-full border p-2 rounded-lg mb-3"
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
              />

              <input
                type="time"
                className="w-full border p-2 rounded-lg mb-4"
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
              />

              <div className="flex gap-2">
                {selectedService && (
                  <Button variant="secondary" onClick={() => navigate(-1)}>
                    Back
                  </Button>
                )}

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
                className="w-full border p-2 rounded-lg mb-3"
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border p-2 rounded-lg mb-3"
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />

              <input
                type="tel"
                placeholder="Phone"
                className="w-full border p-2 rounded-lg mb-3"
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />

              <select
                className="w-full border p-2 rounded-lg mb-3"
                onChange={(e) =>
                  setFormData({ ...formData, state: e.target.value })
                }
              >
                <option value="">Select State</option>
                {Object.keys(locationData).map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>

              <select
                className="w-full border p-2 rounded-lg mb-3"
                disabled={!formData.state}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
              >
                <option value="">Select City</option>
                {formData.state &&
                  locationData[formData.state].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
              </select>

              <textarea
                placeholder="Address"
                className="w-full border p-2 rounded-lg mb-4"
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
              />

              <div className="flex gap-2">
                <Button variant="secondary" onClick={handleBack}>
                  Back
                </Button>

                <Button
                  onClick={handleNext}
                  disabled={
                    !formData.name ||
                    !formData.phone ||
                    !formData.state ||
                    !formData.city
                  }
                >
                  Confirm Booking
                </Button>
              </div>
            </div>
          )}

          {/* SUCCESS */}
          {step === 4 && (
            <div className="text-center">
              <h2 className="text-green-600 text-xl font-bold mb-2">
                Booking Confirmed 🎉
              </h2>

              <div className="bg-gray-50 p-4 rounded-lg mb-4 text-left">
                <p><strong>ID:</strong> {bookingId}</p>

                <p>
                  {formData.service}
                  {formData.subService &&
                    ` (${formData.subService})`}
                </p>

                <p>
                  {formData.date} • {formData.time}
                </p>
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