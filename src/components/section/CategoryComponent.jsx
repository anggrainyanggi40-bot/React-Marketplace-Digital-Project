import { CategoryCard } from "../shared/CategoryCard";
import Category1 from "../../assets/Image/Categori1.png";
import Category2 from "../../assets/Image/Categori2.png";
import Category3 from "../../assets/Image/Categori3.png";
import Category4 from "../../assets/Image/Categori4.png";
import Category5 from "../../assets/Image/Categori5.png";
const Category = () => {
  return (
    <div>
      <div className="pt-5 pr-4 pb-3">
        <h2>Categories</h2>
      </div>
      <div className=" flex  gap-3 pt-4 overflow-x-auto no-scrollbar md:overflow-visible ">
        <CategoryCard image={Category1} title="Productivity" description="Boost your efficiency with AI-powered productivity tools." />
        <CategoryCard image={Category2} title="Marketing" description="nhance your marketing strategies with AI-driven insights." />
        <CategoryCard image={Category3} title="Code" description="Accelerate your coding with intelligent AI assistants." />
        <CategoryCard image={Category4} title="Design" description="Unleash your creativity with AI-enhanced design tools." />
        <CategoryCard image={Category5} title="AI Tools" description="Explore a wide range of innovative AI tools for various applications." />
      </div>
    </div>
  );
};
export default Category;
