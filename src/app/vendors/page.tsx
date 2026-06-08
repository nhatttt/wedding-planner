import vendorsData from "../../../data/vendors.json";

const vendorCategories = [
  "Photographer",
  "Caterer",
  "Florist",
  "DJ / Band",
  "Officiant",
  "Baker",
  "Rentals",
  "Hair & Makeup",
];

export default function VendorsPage() {
  return (
    <div className="max-w-6xl">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Vendors</h1>
        <p className="text-slate-500 mt-1">
          Compare and track vendors across categories
        </p>
      </header>

      {vendorsData.vendors.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 shadow-sm text-center">
          <div className="text-4xl mb-4">◈</div>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">
            No vendors yet
          </h2>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            Start researching vendors to compare quotes, track contacts, and
            manage booking status.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {vendorCategories.map((cat) => (
              <span
                key={cat}
                className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-full text-xs font-medium"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vendorsData.vendors.map((vendor: { id: string; name: string; category: string; status: string }) => (
            <div
              key={vendor.id}
              className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"
            >
              <div className="font-medium text-slate-800">{vendor.name}</div>
              <div className="text-xs text-slate-400 mt-1">
                {vendor.category}
              </div>
              <div className="mt-3">
                <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs">
                  {vendor.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
