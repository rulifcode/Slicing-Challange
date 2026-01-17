// Component untuk 1 kolom link di footer
// Menerima props: title dan links (pakai destructuring)
const LinkColumn = ({ title, links }) => {
  return (
    <div className="link-col">
      <div className="link-col__title">{title}</div>

      {/* Looping semua link pakai map */}
      {links.map((item, index) => (
        <a
          key={index}        
          className="link"
          href={item.href}
        >
          {item.label}
        </a>
      ))}
    </div>
  );
};

export default LinkColumn;
