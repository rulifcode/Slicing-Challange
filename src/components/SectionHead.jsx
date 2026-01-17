// Component untuk judul section (dipakai ulang di banyak section)
const SectionHead = ({ title, subtitle }) => {
  return (
    <div className="section__head">
      {/* bagian Judul utama section */}
      <h2 className="section__title">{title}</h2>

      {/* bagian Subjudul / deskripsi singkat */}
      <p className="section__subtitle">{subtitle}</p>
    </div>
  );
};

export default SectionHead;
