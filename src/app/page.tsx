import budgetData from "../../data/budget.json";
import timelineData from "../../data/timeline.json";
import configData from "../../data/config.json";

export default function Dashboard() {
  const totalSpent = budgetData.categories.reduce(
    (sum, cat) => sum + cat.spent,
    0
  );
  const remaining = budgetData.totalBudget - totalSpent;

  const totalTasks = timelineData.milestones.flatMap((m) => m.tasks);
  const completedTasks = totalTasks.filter((t) => t.status === "done");

  const activeMilestones = timelineData.milestones.filter((m) =>
    m.tasks.some((t) => t.status !== "done")
  );
  const nextMilestone = activeMilestones[0];

  return (
    <div className="max-w-6xl">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">
          Wedding: {configData.wedding.dateRange.preferredSeason} 2028 •{" "}
          {configData.wedding.guestCount.estimated} guests •{" "}
          {configData.wedding.location.region}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">
            Total Budget
          </div>
          <div className="text-2xl font-bold text-slate-900">
            ${budgetData.totalBudget.toLocaleString()}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{
                  width: `${(totalSpent / budgetData.totalBudget) * 100}%`,
                }}
              />
            </div>
            <span className="text-xs text-slate-400">
              {Math.round((totalSpent / budgetData.totalBudget) * 100)}% spent
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">
            Remaining
          </div>
          <div className="text-2xl font-bold text-emerald-600">
            ${remaining.toLocaleString()}
          </div>
          <div className="text-xs text-slate-400 mt-2">
            ${Math.round(remaining / configData.wedding.guestCount.estimated)}{" "}
            per guest available
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">
            Tasks Complete
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {completedTasks.length}/{totalTasks.length}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full"
                style={{
                  width: `${totalTasks.length > 0 ? (completedTasks.length / totalTasks.length) * 100 : 0}%`,
                }}
              />
            </div>
            <span className="text-xs text-slate-400">
              {totalTasks.length > 0
                ? Math.round(
                    (completedTasks.length / totalTasks.length) * 100
                  )
                : 0}
              %
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900 mb-4">
            Budget Breakdown
          </h2>
          <div className="space-y-3">
            {budgetData.categories.map((cat) => (
              <div key={cat.id} className="flex items-center justify-between">
                <span className="text-sm text-slate-600">{cat.name}</span>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-400 rounded-full"
                      style={{
                        width: `${cat.allocated > 0 ? (cat.spent / cat.allocated) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <span className="text-xs text-slate-400 w-16 text-right">
                    ${cat.allocated.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900 mb-4">
            Next Up: {nextMilestone?.title}
          </h2>
          <p className="text-xs text-slate-400 mb-3">
            {nextMilestone?.month}
          </p>
          <div className="space-y-2">
            {nextMilestone?.tasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3">
                <div
                  className={`w-2 h-2 rounded-full ${
                    task.status === "done"
                      ? "bg-emerald-500"
                      : task.status === "in-progress"
                        ? "bg-amber-400"
                        : "bg-slate-300"
                  }`}
                />
                <span
                  className={`text-sm ${
                    task.status === "done"
                      ? "text-slate-400 line-through"
                      : "text-slate-700"
                  }`}
                >
                  {task.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
