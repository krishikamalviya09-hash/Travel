function DestinationCard({ title, image, price }) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img src={image} alt={title} className="w-full h-48 object-cover"/>
      <div className="p-4">
        <h2 className="font-bold text-lg">{title}</h2>
        <p className="text-blue-600 font-semibold">${price}</p>
        <button className="mt-2 bg-blue-500 text-white px-3 py-1 rounded">Book Now</button>
      </div>
    </div>
  );
}

export default DestinationCard;
