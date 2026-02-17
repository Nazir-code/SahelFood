import { useState, useEffect } from 'react';

/**
 * Custom hook for a simple count-up animation
 * @param end The target value to count up to
 * @param duration Animation duration in milliseconds
 * @param start The starting value (default 0)
 */
export const useCountUp = (end: number, duration: number = 2000, start: number = 0) => {
    const [count, setCount] = useState(start);

    useEffect(() => {
        let startTime: number | null = null;
        let animationFrameId: number;

        const step = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            // Ease out quad function
            const easedProgress = progress * (2 - progress);

            setCount(Math.floor(easedProgress * (end - start) + start));

            if (progress < 1) {
                animationFrameId = requestAnimationFrame(step);
            }
        };

        animationFrameId = requestAnimationFrame(step);

        return () => cancelAnimationFrame(animationFrameId);
    }, [end, duration, start]);

    return count;
};
