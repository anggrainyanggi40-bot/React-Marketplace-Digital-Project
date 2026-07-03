import { Button } from "../shared/Button";
import FeaturedImage from "../../assets/Image/Featured.png";
const FeaturedProduct = () => {
  return (
    <div className="pt-5 pb-3 px-2">
      <h2 className="pb-3">Featured Product</h2>
      <div className="flex justify-items-start gap-3">
        <div>
          <img className="h-64 rounded-xl" src={FeaturedImage} alt="" />
        </div>
        <div className="px-4 gap-3.5 h-64">
          <h3 className="font-bold text-primary tracking-normal">Top Rated AI Tool</h3>
          <p className="text-desc w-[147px] md:w-86">Revolutionize your workflow with this highly-rated AI tool. Experience unparalleled efficiency and innovation.</p>
          <div className="py-4">
            <Button title="Learn More" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default FeaturedProduct;
