import SearchForm from '@/components/search/SearchForm'
import HotelList from '@/components/hotels/HotelList'
import MapWrapper from '@/components/map/MapWrapper'

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b shadow-sm sticky top-0 z-20">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-2xl font-black text-blue-600 mb-4">
            HotelFinder
          </h1>
          <SearchForm />
        </div>
      </header>

      <main className="flex-1 container mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8 items-start">
        <div className="w-full lg:w-[60%] order-2 lg:order-1">
          <div className="mb-6 flex justify-between items-end">
            <h2 className="text-xl font-bold text-gray-800">Available Stays</h2>
          </div>
          <HotelList />
        </div>

        <div className="w-full lg:w-[40%] h-[300px] lg:h-[75vh] lg:sticky lg:top-[180px] bg-gray-200 rounded-2xl shadow-inner border border-gray-200 overflow-hidden order-1 lg:order-2">
          <MapWrapper />
        </div>
      </main>
    </div>
  )
}