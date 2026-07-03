import { Button } from "../shared/Button";

const Navbar = () => {
  return (
    <nav className="flex items-center py-3 px-10 border-b border-[#E5E8EB]">
      <div className="flex items-center gap-4">
        <div className="w-4 h-4 bg-white"></div>
        <h3 className="font-bold">DibiTech</h3>
      </div>

      <div className="ml-auto flex items-center gap-10">
        <ul className="hidden md:flex text-white gap-9">
          <a className="hover:text-hover" href="#">
            Explore
          </a>
          <a className="hover:text-hover" href="#">
            Categories
          </a>
          <a className="hover:text-hover" href="#">
            Cart
          </a>
        </ul>
        <Button title="Login" />
      </div>
    </nav>
  );
};

export default Navbar;
