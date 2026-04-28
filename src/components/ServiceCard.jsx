 import Button from "./Button";

function ServiceCard({ name, desc, price, onBook }) {
  return (
    <div className="group bg-white border rounded-2xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">

      <div>
        <h3 className="text-lg font-semibold mb-1 text-gray-800 group-hover:text-indigo-600 transition">
          {name}
        </h3>

        <p className="text-gray-500 text-sm mb-3">
          {desc}
        </p>

        {price && (
          <p className="text-xl font-bold text-indigo-600 mb-4">
            {price}
          </p>
        )}
      </div>

      <Button onClick={onBook} fullWidth size="sm">
        Book Now
      </Button>

    </div>
  );
}

export default ServiceCard;