import budgetData from "../../../data/budget.json";

export default function BudgetPage() {
  const totalSpent = budgetData.categories.reduce(
    (sum, cat) => sum + cat.spent,
    0
  );
  const remaining = budgetData.totalBudget - totalSpent;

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
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
            Categories
          </div>
          <div className="text-xl font-bold text-slate-900 mt-1">
            {budgetData.categories.length}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="p-6 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">
            Category Breakdown
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {budgetData.categories.map((cat) => {
            const pct =
              cat.allocated > 0
                ? Math.round((cat.spent / cat.allocated) * 100)
                : 0;
            return (
              <div
                key={cat.id}
                className="flex items-center justify-between px-6 py-4"
              >
                <div className="flex-1">
                  <div className="font-medium text-slate-800 text-sm">
                    {cat.name}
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
    </div>
  );
}
