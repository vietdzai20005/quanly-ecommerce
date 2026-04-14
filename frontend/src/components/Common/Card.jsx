export default function Card({ children, className = '' }) {
  return (
    <div
      className={`bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow duration-300 ${className}`}
    >
      {children}
    </div>
  );
}
