const links = [
  { label: "Shop", href: "/" },
  { label: "Favorites", href: "/favorites" },
  { label: "Cart", href: "/cart" },
];

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-4">
      <span className="text-xl font-bold text-green-800">
        SummitGear Market
      </span>
      <div className="flex gap-6">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-gray-700 hover:text-green-800"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
