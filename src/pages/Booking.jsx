 import { useState } from "react";
import Button from "../components/Button";

function Booking() {
  const [step, setStep] = useState(1);

  const [data, setData] = useState({
    service: "",
    date: "",
    time: "",
    name: "",
    phone: "",
  });

  const slots = ["9 AM", "11 AM", "1 PM", "4 PM"];

  return (
    <div className="bg-gray-50 min-h-screen px-4 py-10">

      <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow">

        {/* STEPPER */}
        <div className="flex justify-between mb-6 text-sm">
          {["Service", "Time", "Details"].map((s, i) => (
            <div key={i} className="text-center flex-1">
              <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center
              ${step >= i + 1 ? "bg-indigo-500 text-white" : "bg-gray-200"}`}>
                {i + 1}
              </div>
              <p>{s}</p>
            </div>
          ))}
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            {["Cleaning", "Plumbing", "Electrician"].map(s => (
              <button
                key={s}
                onClick={() => setData({ ...data, service: s })}
                className="w-full p-3 border rounded-xl mb-2"
              >
                {s}
              </button>
            ))}

            <Button onClick={() => setStep(2)}>Next</Button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <input
              type="date"
              className="w-full border p-2 mb-3 rounded-xl"
              onChange={(e) => setData({ ...data, date: e.target.value })}
            />

            <div className="grid grid-cols-2 gap-2 mb-4">
              {slots.map(s => (
                <button
                  key={s}
                  onClick={() => setData({ ...data, time: s })}
                  className="border p-2 rounded-xl"
                >
                  {s}
                </button>
              ))}
            </div>

            <Button onClick={() => setStep(3)}>Next</Button>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <input
              placeholder="Name"
              className="w-full border p-2 mb-3 rounded-xl"
              onChange={(e) => setData({ ...data, name: e.target.value })}
            />

            <input
              placeholder="Phone"
              className="w-full border p-2 mb-4 rounded-xl"
              onChange={(e) => setData({ ...data, phone: e.target.value })}
            />

            <Button onClick={() => setStep(4)}>
              Confirm
            </Button>
          </>
        )}

        {/* SUCCESS */}
        {step === 4 && (
          <div className="text-center py-6">
            <h2 className="text-green-600 text-xl font-bold mb-2">
              Booking Confirmed 🎉
            </h2>
            <p className="text-gray-500">We’ll contact you soon</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Booking;