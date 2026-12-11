export function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-600 bg-clip-text text-transparent pb-1">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Tag({ children }) {
  return (
    <span className="px-3 py-1 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200 rounded-full text-sm font-medium">
      {children}
    </span>
  );
}

export function TagList({ items }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </div>
  );
}

export function BulletList({ items }) {
  return (
    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-gradient-to-r from-indigo-600 to-teal-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
