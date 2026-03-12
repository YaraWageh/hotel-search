import { Hotel } from '@/types';
import Image from 'next/image';
import { memo } from 'react';
import { FaStar, FaMapMarkerAlt } from 'react-icons/fa';

interface HotelCardProps {
    hotel: Hotel;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    isActive?: boolean;
    isPriority?: boolean;
}

const HotelCard = memo(({ hotel, onMouseEnter, onMouseLeave, isActive, isPriority = false }: HotelCardProps) => {
    return (
        <div
            className={`bg-white rounded-xl shadow-sm overflow-hidden border flex flex-col transition-all duration-200 hover:shadow-md ${isActive ? 'ring-2 ring-blue-500 border-transparent' : 'border-gray-100'}`}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <div className="relative h-40 sm:h-48 w-full shrink-0">
                <Image
                    src={hotel.image}
                    alt={`Photo of ${hotel.name}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={isPriority}
                />
            </div>
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg text-gray-900 leading-tight">{hotel.name}</h3>
                    <div className="flex items-center bg-blue-50 px-2 py-1 rounded" aria-label={`Rating: ${hotel.rating} out of 5`}>
                        <span className="font-medium text-blue-700 text-sm">{hotel.rating}</span>
                        <FaStar className="text-yellow-400 w-3 h-3 ml-1" aria-hidden="true" />
                    </div>
                </div>

                <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                    {hotel.description}
                </p>

                <div className="flex justify-between items-end mt-auto">
                    <div className="flex items-center text-sm text-gray-500">
                        <FaMapMarkerAlt className="mr-1 w-3 h-3" aria-hidden="true" />
                        <span className="truncate max-w-[120px]">
                            {hotel.location.lat.toFixed(2)}°N, {Math.abs(hotel.location.lng).toFixed(2)}°W
                        </span>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-gray-500">per night</p>
                        <p className="font-bold text-lg text-gray-900" aria-label={`Price: $${hotel.pricePerNight} per night`}>${hotel.pricePerNight}</p>
                    </div>
                </div>
            </div>
        </div>
    );
});

HotelCard.displayName = 'HotelCard';

export default HotelCard;
