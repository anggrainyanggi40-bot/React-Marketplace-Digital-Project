import heroImage from "../../assets/Image/hero.png";

const Hero = () => {
  return (
    <div
      className="relative rounded-2xl h-[450px]  bg-cover bg-center bg-no-repeat opacity-60%"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="absolute inset-0 bg-black/35 rounded-2xl"></div>

      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-5">
        <h1 className="text-3xl md:text-5xl font-bold">Discover the Future of Work with AI</h1>

        <p className="mt-4 max-w-3xl text-sm md:text-lg">Explore a curated marketplace of AI-powered tools designed to transform your workflow and unlock new possibilities.</p>
      </div>
    </div>
  );
};

export default Hero;
