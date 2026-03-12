import { useEffect, useState } from 'react';

export function useIntersectionObserver(
    options: IntersectionObserverInit = {}
): [boolean, (node: Element | null) => void] {
    const [isIntersecting, setIsIntersecting] = useState(false);
    const [element, setElement] = useState<Element | null>(null);

    useEffect(() => {
        if (!element) {
            setIsIntersecting(false);
            return;
        }

        const observer = new IntersectionObserver(([entry]) => {
            setIsIntersecting(entry.isIntersecting);
        }, options);

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [element, options.threshold, options.root, options.rootMargin]);

    return [isIntersecting, setElement];
}
