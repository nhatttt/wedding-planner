import timelineData from "../../../data/timeline.json";

const statusColors: Record<string, string> = {
  done: "bg-emerald-500",
  "in-progress": "bg-amber-400",
  "not-started": "bg-slate-300",
};

const statusLabels: Record<string, string> = {
  done: "Done",
  "in-progress": "In Progress",
  "not-started": "Not Started",
};

export default function TimelinePage() {
  const totalTasks = timelineData.milestones.flatMap((m) => m.tasks);
  const done = totalTasks.filter((t) => t.status === "done").length;
  const inProgress = totalTasks.filter(
    (t) => t.status === "in-progress"
  ).length;

  return (
    <div className="max-w-4xl">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Timeline</h1>
        <p className="text-slate-500 mt-1">
          Month-by-month planning milestones
        </p>
      </header>

      <div className="flex gap-4 mb-8">
        <div className="px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500">Done</span>
          <span className="ml-2 font-semibold text-emerald-600">{done}</span>
        </div>
        <div className="px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500">In Progress</span>
          <span className="ml-2 font-semibold text-amber-600">
            {inProgress}
          </span>
        </div>
        <div className="px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm">
          <span className="text-xs text-slate-500">Total</span>
          <span className="ml-2 font-semibold text-slate-800">
            {totalTasks.length}
          </span>
        </div>
      </div>

      <div className="space-y-6">
        {timelineData.milestones.map((milestone) => (
          <div
            key={milestone.id}
            className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-900">
                  {milestone.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {milestone.month}
                </p>
              </div>
              <div className="text-xs text-slate-400">
                {milestone.tasks.filter((t) => t.status === "done").length}/
                {milestone.tasks.length} complete
              </div>
            </div>
            <div className="divide-y divide-slate-50">
              {milestone.tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 px-6 py-3"
                >
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${statusColors[task.status]}`}
                  />
                  <span
                    className={`text-sm flex-1 ${
                      task.status === "done"
                        ? "text-slate-400 line-through"
                        : "text-slate-700"
                    }`}
                  >
                    {task.text}
                  </span>
                  <span className="text-xs text-slate-400">
                    {statusLabels[task.status]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
