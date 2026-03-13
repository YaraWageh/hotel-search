'use client';

import { ErrorBoundary } from 'react-error-boundary';
import { useQueryErrorResetBoundary, useQueryClient } from '@tanstack/react-query';
import { useState, useCallback, useEffect, ReactNode } from 'react';

interface ErrorFallbackProps {
    error: Error;
    resetErrorBoundary: () => void;
    isResetting: boolean;
}

function ErrorFallback({ error, resetErrorBoundary, isResetting }: ErrorFallbackProps) {
    return (
        <div className="bg-red-50 p-6 md:p-8 rounded-xl border border-red-100 flex flex-col items-center justify-center text-center space-y-4">
            <div className="bg-red-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
            </div>
            <div>
                <h3 className="font-bold text-red-800 text-lg">Failed to load hotels</h3>
                <p className="text-red-600 text-sm mt-1">{error?.message || 'Please check your connection and try again.'}</p>
            </div>
            <button
                onClick={() => resetErrorBoundary()}
                disabled={isResetting}
                className="mt-2 text-sm font-bold bg-white text-red-600 hover:bg-red-100 border border-red-200 px-6 py-2.5 rounded-lg shadow-sm transition-all focus:ring-4 focus:ring-red-100 outline-none disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
                {isResetting ? (
                    <>
                        <div className="w-4 h-4 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                        <span>Retrying...</span>
                    </>
                ) : (
                    <span>Try Again</span>
                )}
            </button>
        </div>
    );
}

interface HotelListErrorBoundaryProps {
    children: ReactNode;
    onReset?: (retryCount: number) => void;
}

export function HotelListErrorBoundary({ children, onReset }: HotelListErrorBoundaryProps) {
    const { reset } = useQueryErrorResetBoundary();
    const queryClient = useQueryClient();
    const [retryCount, setRetryCount] = useState(0);
    const [isResetting, setIsResetting] = useState(false);

    const handleReset = useCallback(() => {
        setIsResetting(true);

        setTimeout(() => {
            reset();
            queryClient.removeQueries({ queryKey: ['hotels'] });
            setRetryCount(c => c + 1);
            setIsResetting(false);
            onReset?.(retryCount + 1);
        }, 600);
    }, [reset, queryClient, onReset, retryCount]);

    // Auto-retry when coming back online
    useEffect(() => {
        const handleOnline = () => {
            handleReset();
        };

        window.addEventListener('online', handleOnline);
        return () => window.removeEventListener('online', handleOnline);
    }, [handleReset]);

    return (
        <ErrorBoundary
            fallbackRender={({ error }: { error: any }) => (
                <ErrorFallback
                    error={error}
                    resetErrorBoundary={handleReset}
                    isResetting={isResetting}
                />
            )}
        >
            {/* The retryCount as key ensures the content remounts when we retry */}
            <div key={retryCount}>
                {children}
            </div>
        </ErrorBoundary>
    );
}
