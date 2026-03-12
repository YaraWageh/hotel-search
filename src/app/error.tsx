'use client';

import { useEffect } from 'react';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-[60vh] flex items-center justify-center p-6">
            <div className="bg-red-50 p-6 md:p-8 rounded-xl border border-red-100 flex flex-col items-center justify-center text-center space-y-4 max-w-lg w-full shadow-lg">
                <div className="bg-red-100 p-4 rounded-full">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                    </svg>
                </div>
                <div>
                    <h3 className="font-bold text-red-800 text-xl">Something went wrong!</h3>
                    <p className="text-red-600 mt-2 text-sm leading-relaxed">
                        {error?.message || 'We encountered an unexpected error while trying to load the application. Please check your connection or try again later.'}
                    </p>
                </div>
                <button
                    onClick={() => reset()}
                    className="mt-4 font-bold bg-red-600 text-white hover:bg-red-700 px-8 py-3 rounded-lg shadow-md transition-all focus:ring-4 focus:ring-red-200 outline-none"
                >
                    Try Again
                </button>
            </div>
        </div>
    );
}
