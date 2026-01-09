import { useNavigate } from 'react-router-dom';

function DestinationCard({ title, image, price }) {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/book', { state: { destination: title, price: price } });
  };

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col h-full transform transition duration-300 hover:scale-105 hover:shadow-xl">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="font-bold text-lg mb-2">{title}</h2>
        <p className="text-blue-600 font-semibold mb-4">${price}</p>
        <button
          onClick={handleBookNow}
          className="mt-auto cursor-pointer w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-2 px-4 rounded transition duration-200"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

export default DestinationCard;
