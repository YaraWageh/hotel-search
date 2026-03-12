export default function HotelCardSkeleton() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-pulse">
            <div className="w-full h-48 sm:h-56 bg-gray-200" />
            <div className="p-4 sm:p-5 space-y-4">
                <div className="flex justify-between items-start gap-4">
                    <div className="space-y-2 flex-1">
                        <div className="h-5 bg-gray-200 rounded w-3/4" />
                        <div className="h-4 bg-gray-200 rounded w-1/2" />
                    </div>
                    <div className="h-6 bg-gray-200 rounded w-12" />
                </div>
                <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-4 bg-gray-200 rounded w-4/5" />
                </div>
                <div className="h-8 bg-gray-200 rounded w-1/3 pt-2" />
            </div>
        </div>
    );
}
