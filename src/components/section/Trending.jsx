import { TrendingCard } from "../shared/TrendingCard";
import Trending1 from "../../assets/Image/Trending1.png";
import Trending2 from "../../assets/Image/Trending2.png";
import Trending3 from "../../assets/Image/Trending3.png";
import Trending4 from "../../assets/Image/Trending4.png";
const Trending = () => {
  return (
    <div>
      <div className="pt-5 pr-4 pb-3">
        <h2>Trending</h2>
      </div>
      <div className=" flex justify-between pb-3 gap-3 overflow-x-auto no-scrollbar md:overflow-visible ">
        <TrendingCard image={Trending1} title="AI Writing Assistant" description="Generate high-quality content effortlessly with this AI writing assistant." />
        <TrendingCard image={Trending2} title="AI Image Generator" description="Create stunning visuals with the power of AI image generation." />
        <TrendingCard image={Trending3} title="AI Data Analysis Tool" description="Analyze complex data sets and gain valuable insights with this AI tool." />
        <TrendingCard image={Trending4} title="AI Customer Support" description="Enhance your customer service with AI-powered support solutions." />
      </div>
    </div>
  );
};
export default Trending;
