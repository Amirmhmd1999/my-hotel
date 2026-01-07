import Link from 'next/link';

interface RoomCardProps {
  id: string;
  name: string;
  description: string;
  amenities: string[];
  price: string;
  rating: number;
  icon: string;
  color: string;
  buttonColor: string;
}

export default function RoomCard({
  name,
  description,
  amenities,
  price,
  rating,
  icon,
  color,
  buttonColor,
}: RoomCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
      <div className={`relative h-64 bg-gradient-to-br ${color} overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center text-white">
          <span className="text-4xl">{icon}</span>
        </div>
      </div>

      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-2xl font-bold text-gray-800">{name}</h4>
            <p className="text-gray-600 text-sm mt-1">Premium Experience</p>
          </div>
          <span className="text-3xl">{'⭐'.repeat(rating)}</span>
        </div>

        <p className="text-gray-600 mb-6">{description}</p>

        <div className="mb-6 space-y-3">
          {amenities.map((amenity, idx) => (
            <div key={idx} className="flex items-center text-gray-700">
              <span className="text-green-500 mr-2">✓</span>
              <span>{amenity}</span>
            </div>
          ))}
        </div>

        <div className="border-t pt-6 flex justify-between items-center">
          <div>
            <p className="text-gray-600 text-sm">Starting from</p>
            <p className="text-3xl font-bold">{price}</p>
          </div>
          <Link
            href="/en/booking"
            className={`${buttonColor} text-white px-6 py-3 rounded-lg font-bold transition transform hover:scale-105`}
          >
            Book
          </Link>
        </div>
      </div>
    </div>
  );
}
