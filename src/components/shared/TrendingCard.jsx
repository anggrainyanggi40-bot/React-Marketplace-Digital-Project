export const TrendingCard = ({ title, image, description }) => {
  return (
    <div className="w-[223px] shrink-0 flex flex-col pb-3">
      <img src={image} alt={title} className="h-[223px] w-[223px]  my-4 rounded-xl pb-3 " />

      <h3 className="text-primary font-semibold text-base leading-5  min-h-6">{title}</h3>

      <p className="text-desc text-sm leading-5  ">{description}</p>
    </div>
  );
};
