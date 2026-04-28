  import Button from "./Button";

function ServiceCard({ name, desc, price, onBook }) {
  return (
    <div className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">

      {/* Top Content */}
      <div>

        <h3 className="text-lg font-semibold mb-1 text-gray-800">
          {name}
        </h3>

        <p className="text-gray-500 text-sm mb-3">
          {desc}
        </p>

        {price && (
          <p className="text-xl font-bold text-blue-600 mb-4">
            {price}
          </p>
        )}

      </div>

      {/* CTA */}
      <Button onClick={onBook} fullWidth size="sm">
        Book Now
      </Button>

    </div>
  );
}

export default ServiceCard;