import { impact } from '../data/portfolio';

const loadTimes = [
  { label: 'Before', value: 'About 60 seconds', width: '100%', color: 'bg-[#6f6560]' },
  { label: 'After', value: 'Under 5 seconds', width: '8.33%', color: 'bg-accent' },
];

export default function Impact() {
  return (
    <section className="bg-[#141110] text-[#f7f3f0] dark:bg-panel">
      <div className="section">
        <h2 className="section-title max-w-[34ch]">
          A critical dashboard now loads in under 5 seconds, down from 60
        </h2>
        <p className="mt-4 max-w-[60ch] text-[#c9beb8]">
          Achieved by tuning MongoDB and SQL queries and adding Redis caching on a live savings
          platform.
        </p>

        <dl className="mt-10 space-y-6">
          {loadTimes.map((row) => (
            <div key={row.label}>
              <div className="flex justify-between gap-4">
                <dt className="font-semibold">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
              <div className="mt-2 h-10 md:h-14">
                <div className={`bar h-full ${row.color}`} style={{ width: row.width }} />
              </div>
            </div>
          ))}
        </dl>

        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {impact.map((item) => (
            <li key={item.value}>
              <span className="block font-display text-5xl font-extrabold leading-none">
                {item.value}
              </span>
              <span className="mt-3 block max-w-[30ch] text-[#c9beb8]">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
