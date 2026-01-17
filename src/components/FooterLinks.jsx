import LinkColumn from "./LinkColumn";

// Component untuk kumpulan semua kolom link footer
const FooterLinks = () => {
  // Data link disimpan dalam array biar gampang diubah dan scalable
  const columns = [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "Pricing", href: "#pricing" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Docs", href: "#" },
        { label: "Community", href: "#" },
        { label: "Support", href: "#" },
      ],
    },
  ];

  return (
    <div className="footer__links">
      {/* Looping setiap kolom */}
      {columns.map((col, index) => (
        // Spread operator (...) untuk kirim semua properti ke component
        <LinkColumn key={index} {...col} />
      ))}
    </div>
  );
};

export default FooterLinks;
    