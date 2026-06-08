import venuesData from "../../../data/venues.json";

export default function VenuesPage() {
  return (
    <div className="max-w-6xl">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Venues</h1>
        <p className="text-slate-500 mt-1">
          Research and compare wedding venues in Western MA / CT
        </p>
      </header>

      {venuesData.venues.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 shadow-sm text-center">
          <div className="text-4xl mb-4">⌂</div>
          <h2 className="text-lg font-semibold text-slate-800 mb-2">
            No venues saved yet
          </h2>
          <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
            Start researching venues to track capacity, pricing, availability,
            and your notes.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg mx-auto text-left">
            <div className="p-4 bg-slate-50 rounded-lg">
              <div className="text-sm font-medium text-slate-700 mb-1">
                Key criteria
              </div>
              <ul className="text-xs text-slate-500 space-y-1">
                <li>• Capacity: 150-200 guests</li>
                <li>• Season: Late Sept - Early Nov</li>
                <li>• Region: Western MA / CT</li>
                <li>• Budget: $12,500 allocated</li>
              </ul>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <div className="text-sm font-medium text-slate-700 mb-1">
                Areas to explore
              </div>
              <ul className="text-xs text-slate-500 space-y-1">
                <li>• Berkshires</li>
                <li>• Pioneer Valley</li>
                <li>• Litchfield County</li>
                <li>• Hartford County</li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {venuesData.venues.map((venue: { id: string; name: string; location: string; capacity: number; priceRange: string }) => (
            <div
              key={venue.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="h-40 bg-slate-100 flex items-center justify-center text-slate-400">
                Photo
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-slate-900">{venue.name}</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {venue.location}
                </p>
                <div className="flex gap-3 mt-3">
                  <span className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-600">
                    {venue.capacity} guests
                  </span>
                  <span className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-600">
                    {venue.priceRange}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
