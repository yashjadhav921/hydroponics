import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Masonry.css';

// Media Query Hook
const useMedia = (queries, values, defaultValue) => {
    const get = () => {
        // Check if we are in environment that supports window / matchMedia
        if (typeof window === 'undefined') return defaultValue;
        const match = queries.findIndex(q => window.matchMedia(q).matches);
        return values[match] ?? defaultValue;
    };

    const [value, setValue] = useState(get);

    useEffect(() => {
        const handler = () => setValue(get);
        if (typeof window !== 'undefined') {
            const queryLists = queries.map(q => window.matchMedia(q));
            queryLists.forEach(mql => mql.addEventListener('change', handler));
            return () => queryLists.forEach(mql => mql.removeEventListener('change', handler));
        }
    }, [queries]);

    return value;
};

// Use Measure Hook to get element dimensions
const useMeasure = () => {
    const ref = useRef(null);
    const [size, setSize] = useState({ width: 0, height: 0 });

    useLayoutEffect(() => {
        if (!ref.current) return;
        const ro = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            setSize({ width, height });
        });
        ro.observe(ref.current);
        return () => ro.disconnect();
    }, []);

    return [ref, size];
};

// Preload Images Helper
const preloadImages = async urls => {
    await Promise.all(
        urls.map(
            src =>
                new Promise(resolve => {
                    const img = new Image();
                    img.src = src;
                    img.onload = img.onerror = () => resolve();
                })
        )
    );
};

// Masonry Component
const Masonry = ({
    items,
    onItemClick, // Changed from direct window.open
    ease = 'power3.out',
    duration = 0.6,
    stagger = 0.05,
    animateFrom = 'bottom',
    scaleOnHover = true,
    hoverScale = 0.95,
    blurToFocus = true,
    colorShiftOnHover = false
}) => {
    // Columns logic reversed a bit based on width (larger width = more cols)
    const columns = useMedia(
        ['(min-width: 1500px)', '(min-width: 1000px)', '(min-width: 600px)', '(min-width: 400px)'],
        [5, 4, 3, 2],
        1
    );

    const [containerRef, { width }] = useMeasure();
    const [imagesReady, setImagesReady] = useState(false);

    // Preload images
    useEffect(() => {
        if (items.length > 0) {
            preloadImages(items.map(i => i.img)).then(() => setImagesReady(true));
        }
    }, [items]);

    const grid = useMemo(() => {
        if (!width || !items.length) return [];

        const colHeights = new Array(columns).fill(0);
        const columnWidth = width / columns;
        const spacing = 0; // Handled by CSS wrapper padding

        return items.map(child => {
            const minHeight = Math.min(...colHeights);
            const col = colHeights.indexOf(minHeight);
            const x = columnWidth * col;

            // Calculate scaled height based on column width and original aspect ratio (height passed in items usually)
            // If items have explicit height use that, else default fallback
            const itemHeight = child.height || 300;
            const y = colHeights[col];

            colHeights[col] += itemHeight;

            return { ...child, x, y, w: columnWidth, h: itemHeight };
        });
    }, [columns, items, width]);

    const hasMounted = useRef(false);

    // Layout Animation Logic
    useLayoutEffect(() => {
        if (!imagesReady || !width) return;

        grid.forEach((item, index) => {
            const selector = `[data-key="${item.id}"]`;
            const animationProps = {
                x: item.x,
                y: item.y,
                width: item.w,
                height: item.h
            };

            if (!hasMounted.current) {
                // Initial Mount Animation
                let initialPos = { x: item.x, y: item.y };
                if (animateFrom === 'bottom') initialPos.y = window.innerHeight + 100;

                const initialState = {
                    opacity: 0,
                    x: initialPos.x,
                    y: initialPos.y,
                    width: item.w,
                    height: item.h,
                    ...(blurToFocus && { filter: 'blur(10px)' })
                };

                gsap.fromTo(selector, initialState, {
                    opacity: 1,
                    ...animationProps,
                    ...(blurToFocus && { filter: 'blur(0px)' }),
                    duration: 0.8,
                    ease: 'power3.out',
                    delay: index * stagger
                });
            } else {
                // Update Animation (Resize/Reorder)
                gsap.to(selector, {
                    ...animationProps,
                    duration: duration,
                    ease: ease,
                    overwrite: 'auto'
                });
            }
        });

        hasMounted.current = true;
    }, [grid, imagesReady, stagger, animateFrom, blurToFocus, duration, ease, width]);

    // Event Handlers
    const handleMouseEnter = (e, item) => {
        const element = e.currentTarget;
        const selector = `[data-key="${item.id}"]`;

        if (scaleOnHover) {
            gsap.to(selector, {
                scale: hoverScale,
                duration: 0.3,
                ease: 'power2.out'
            });
        }

        if (colorShiftOnHover) {
            const overlay = element.querySelector('.color-overlay');
            if (overlay) {
                gsap.to(overlay, {
                    opacity: 0.3,
                    duration: 0.3
                });
            }
        }
    };

    const handleMouseLeave = (e, item) => {
        const element = e.currentTarget;
        const selector = `[data-key="${item.id}"]`;

        if (scaleOnHover) {
            gsap.to(selector, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        }

        if (colorShiftOnHover) {
            const overlay = element.querySelector('.color-overlay');
            if (overlay) {
                gsap.to(overlay, {
                    opacity: 0,
                    duration: 0.3
                });
            }
        }
    };

    return (
        <div ref={containerRef} className="list pb-20">
            {grid.map(item => (
                <div
                    key={item.id}
                    data-key={item.id}
                    className="item-wrapper"
                    style={{ height: item.h, width: item.w }} // Explicit dimensions for layout
                    onClick={() => onItemClick && onItemClick(item)}
                    onMouseEnter={e => handleMouseEnter(e, item)}
                    onMouseLeave={e => handleMouseLeave(e, item)}
                >
                    <div className="item-img relative overflow-hidden group">
                        <img
                            src={item.img}
                            alt=""
                            className="w-full h-full object-cover rounded-3xl"
                            draggable="false"
                        />
                        {/* Text overlay on hover or always visible */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 rounded-3xl">
                            <span className="text-white font-bold text-xl">{item.name}</span>
                            <span className="text-green-300 font-medium text-sm">View Details</span>
                        </div>
                    </div>
                </div>
            ))}
            {/* Spacer div to push footer down based on absolute positioning logic */}
            <div style={{ height: Math.max(...(grid.length ? grid.map(i => i.y + i.h) : [800])) }} className="pointer-events-none w-full"></div>
        </div>
    );
};

export default Masonry;
