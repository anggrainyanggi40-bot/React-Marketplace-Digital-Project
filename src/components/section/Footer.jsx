import icon1 from "../../assets/Icon/icon1.svg";
import icon2 from "../../assets/Icon/Icon2.svg";
import icon3 from "../../assets/Icon/icon-3.svg";
const Footer = () => {
  return (
    <div className="gap-6 px-5 py-10">
      <div className="grid grid-cols-2 place-items-center md:grid-cols-4 text-desc">
        <div className="hover:text-hover">
          <a href="#AboutUs">About Us</a>
        </div>
        <div className="hover:text-hover">
          <a href="#Contact">Contact</a>
        </div>
        <div className="hover:text-hover">
          <a href="#TermofServices">Terms of Service</a>
        </div>
        <div className="hover:text-hover">
          <a href="PrivacyPolicy">Privacy Policy</a>
        </div>
      </div>
      <ul className="flex justify-center gap-4 py-10">
        <li>
          <a href="#twitter">
            <img src={icon1} alt="Twitter" />
          </a>
        </li>
        <li>
          <a href="#Instagram">
            <img src={icon2} alt="Instagram" />
          </a>
        </li>
        <li>
          <a href="#facebook">
            <img src={icon3} alt="Facebook" />
          </a>
        </li>
      </ul>

      <p className="text-center text-desc py-10">© 2026 DibiTech. All rights reserved.</p>
    </div>
  );
};

export default Footer;
