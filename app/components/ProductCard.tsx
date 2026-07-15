type ProductCardProps = {
  title: string;
  price: number;
  image: string;
  description: string;
  maxLength?: number;
};

export default function ProductCard({
  title,
  price,
  image,
  description,
  maxLength = 100,
}: ProductCardProps) {
  // funcion para truncar la cantidad de caracteres
  const truncateText = (text: string, max: number) => {
    if (text.length <= max) return text;
    return text.substring(0, max) + "...";
  };

  return (
    <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="h-48 w-full bg-gray-100 flex items-center justify-center p-4">
        <img src={image} alt={title} className="h-full w-full object-contain" />
      </div>
      <div className="p-4">
        <h2 className="text-lg font-semibold line-clamp-2 min-h-[3.5rem]">
          {title}
        </h2>
        <p className="text-gray-600 mt-2 text-sm line-clamp-3 min-h-[4.5rem]">
          {truncateText(description, maxLength)}
        </p>
        <div className="flex justify-between items-center mt-4">
          <p className="text-gray-800 font-bold text-xl">${price.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
