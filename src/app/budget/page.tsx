import budgetData from "../../../data/budget.json";

interface SourcingItem {
  item: string;
  estimatedCostVN: number;
  estimatedCostUS: number;
}

interface Sourcing {
  vietnam?: {
    items: SourcingItem[];
    notes: string;
  };
}

interface Category {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  payments: unknown[];
  sourcing?: Sourcing;
}

export default function BudgetPage() {
  const categories = budgetData.categories as Category[];
  const totalSpent = categories.reduce((sum, cat) => sum + cat.spent, 0);
  const remaining = budgetData.totalBudget - totalSpent;

  const vietnamCategories = categories.filter((cat) => cat.sourcing?.vietnam);
  const totalVNSavings = vietnamCategories.reduce((sum, cat) => {
    const items = cat.sourcing!.vietnam!.items;
    return (
      sum +
      items.reduce((s, i) => s + (i.estimatedCostUS - i.estimatedCostVN), 0)
    );
  }, 0);

  return (
    <div className="max-w-6xl">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Budget</h1>
        <p className="text-slate-500 mt-1">
          Track spending across all wedding categories
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
            Total Budget
          </div>
          <div className="text-xl font-bold text-slate-900 mt-1">
            ${budgetData.totalBudget.toLocaleString()}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
            Spent
          </div>
          <div className="text-xl font-bold text-rose-600 mt-1">
            ${totalSpent.toLocaleString()}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
            Remaining
          </div>
          <div className="text-xl font-bold text-emerald-600 mt-1">
            ${remaining.toLocaleString()}
          </div>
        </div>
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-5 shadow-sm">
          <div className="text-xs font-medium text-amber-700 uppercase tracking-wide">
            Vietnam Savings
          </div>
          <div className="text-xl font-bold text-amber-800 mt-1">
            ~${totalVNSavings.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm mb-8">
        <div className="p-6 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">Category Breakdown</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {categories.map((cat) => {
            const pct =
              cat.allocated > 0
                ? Math.round((cat.spent / cat.allocated) * 100)
                : 0;
            const hasVN = !!cat.sourcing?.vietnam;
            return (
              <div
                key={cat.id}
                className="flex items-center justify-between px-6 py-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-slate-800 text-sm">
                      {cat.name}
                    </span>
                    {hasVN && (
                      <span className="px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded text-[10px] font-medium uppercase">
                        VN
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex items-center gap-3">
                    <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400">{pct}%</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-slate-900">
                    ${cat.spent.toLocaleString()}{" "}
                    <span className="text-slate-400 font-normal">
                      / ${cat.allocated.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 shadow-sm">
        <div className="p-6 border-b border-amber-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-amber-900">
                Vietnam Sourcing — Spring 2027
              </h2>
              <p className="text-xs text-amber-700 mt-1">
                {budgetData.vietnamTrip.duration} •{" "}
                {budgetData.vietnamTrip.locations.join(" → ")}
              </p>
            </div>
            <div className="text-right">
              <div className="text-xs text-amber-600">Est. Total Savings</div>
              <div className="text-lg font-bold text-amber-900">
                ~${totalVNSavings.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        <div className="divide-y divide-amber-200/60">
          {vietnamCategories.map((cat) => {
            const sourcing = cat.sourcing!.vietnam!;
            const catSavings = sourcing.items.reduce(
              (s, i) => s + (i.estimatedCostUS - i.estimatedCostVN),
              0
            );
            return (
              <div key={cat.id} className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-amber-900">{cat.name}</h3>
                  <span className="text-xs text-emerald-700 font-medium bg-emerald-100 px-2 py-0.5 rounded-full">
                    Save ~${catSavings.toLocaleString()}
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-xs text-amber-700 uppercase tracking-wide">
                        <th className="text-left pb-2 font-medium">Item</th>
                        <th className="text-right pb-2 font-medium">
                          US Price
                        </th>
                        <th className="text-right pb-2 font-medium">
                          VN Price
                        </th>
                        <th className="text-right pb-2 font-medium">Saved</th>
                      </tr>
                    </thead>
                    <tbody className="text-amber-900">
                      {sourcing.items.map((item, idx) => (
                        <tr
                          key={idx}
                          className="border-t border-amber-100/50"
                        >
                          <td className="py-2">{item.item}</td>
                          <td className="py-2 text-right text-slate-500">
                            ${item.estimatedCostUS.toLocaleString()}
                          </td>
                          <td className="py-2 text-right font-medium">
                            ${item.estimatedCostVN.toLocaleString()}
                          </td>
                          <td className="py-2 text-right text-emerald-700">
                            -$
                            {(
                              item.estimatedCostUS - item.estimatedCostVN
                            ).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-amber-700 mt-3 italic">
                  {sourcing.notes}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
