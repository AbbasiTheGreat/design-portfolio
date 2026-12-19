const clients = [
  { name: 'Itteha Enterprises',         logo: '/images/clients/itteha.png',    cls: 'h-14' },
  { name: 'Hills Dot',                  logo: '/images/clients/hills-dot.png', cls: 'h-24' },
  { name: 'Oleka',                      logo: '/images/clients/oleka.png',      cls: 'h-14' },
  { name: 'Advisors Marketing Mastery', logo: '/images/clients/amm.png',        cls: 'h-14' },
  { name: 'BCI',                        logo: '/images/clients/Bci.png',        cls: 'h-14' },
];

export default function Marquee() {
  const row = [...clients, ...clients, ...clients, ...clients];

  return (
    <div
      className="overflow-hidden border-y border-ivory/10 bg-charcoal-900 py-8"
      aria-label="Our clients"
    >
      <div className="animate-marquee flex w-max items-center">
        {row.map((client, i) => (
          <div key={i} className="flex items-center">
            <img
              src={client.logo}
              alt={client.name}
              className={`mx-12 w-auto object-contain ${client.cls}`}
              loading="lazy"
            />
            <span className="h-2.5 w-2.5 rounded-full bg-green flex-shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
