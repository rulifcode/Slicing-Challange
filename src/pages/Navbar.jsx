import Brand from "../components/NavBrand";
import NavMenu from "../components/NavMenu";
import NavActions from "../components/NavActions";
import "../styles/global.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Brand />
        <NavMenu />
        <NavActions />
      </div>
    </header>
  );
};

export default Navbar;
