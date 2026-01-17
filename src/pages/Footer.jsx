import FooterBrand from "../components/FooterBrand";
import FooterLinks from "../components/FooterLinks";
import FooterBottom from "../components/FooterBottom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <FooterBrand />
        <FooterLinks />
      </div>

      <FooterBottom />
    </footer>
  );
};

export default Footer;
