export default function SkeletonLoader() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
              <th className="px-6 py-4 text-left"><div className="h-4 bg-slate-200 rounded animate-pulse w-20"></div></th>
              <th className="px-6 py-4 text-left"><div className="h-4 bg-slate-200 rounded animate-pulse w-20"></div></th>
              <th className="px-6 py-4 text-left"><div className="h-4 bg-slate-200 rounded animate-pulse w-12"></div></th>
              <th className="px-6 py-4 text-left"><div className="h-4 bg-slate-200 rounded animate-pulse w-16"></div></th>
              <th className="px-6 py-4 text-left"><div className="h-4 bg-slate-200 rounded animate-pulse w-16"></div></th>
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, i) => (
              <tr key={i} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-200 rounded-lg animate-pulse" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-slate-200 rounded animate-pulse w-40" />
                      <div className="h-3 bg-slate-100 rounded animate-pulse w-24" />
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-24" />
                </td>
                <td className="px-6 py-5">
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-16" />
                </td>
                <td className="px-6 py-5">
                  <div className="h-8 bg-slate-200 rounded-lg animate-pulse w-16" />
                </td>
                <td className="px-6 py-5">
                  <div className="h-4 bg-slate-200 rounded animate-pulse w-12" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
