import React, { useState, useEffect, useRef } from 'react';

interface TypeWriterProps {
    text: string;
    className?: string;
    speed?: number;
    delay?: number;
}

const TypeWriter: React.FC<TypeWriterProps> = ({
    text,
    className = '',
    speed = 100,
    delay = 0,
}) => {
    const [displayedText, setDisplayedText] = useState('');
    const [hasStarted, setHasStarted] = useState(false);
    const elementRef = useRef<HTMLSpanElement>(null);
    const hasTriggered = useRef(false);

    // Observe when element enters viewport
    useEffect(() => {
        const el = elementRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasTriggered.current) {
                    hasTriggered.current = true;
                    setTimeout(() => setHasStarted(true), delay);
                }
            },
            { threshold: 0.5 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [delay]);

    // Type character by character
    useEffect(() => {
        if (!hasStarted) return;

        let i = 0;
        const interval = setInterval(() => {
            i++;
            setDisplayedText(text.slice(0, i));
            if (i >= text.length) {
                clearInterval(interval);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [hasStarted, text, speed]);

    return (
        <span ref={elementRef} className={className}>
            {displayedText}
            {hasStarted && (
                <span className="inline-block w-[2px] h-[1em] bg-teal ml-[2px] align-middle animate-pulse" />
            )}
            {/* Reserve space so layout doesn't shift */}
            {!hasStarted && <span className="invisible">{text}</span>}
        </span>
    );
};

export default TypeWriter;
