export interface Location {
    lat: number;
    lng: number;
}

export interface Hotel {
    id: string;
    name: string;
    rating: number;
    pricePerNight: number;
    image: string;
    description: string;
    location: Location;
}

export interface SearchFilters {
    locationQuery: string;
    checkIn: string | null;
    checkOut: string | null;
    adults: number;
    children: number;
}

export interface Bounds {
    north: number;
    south: number;
    east: number;
    west: number;
}
