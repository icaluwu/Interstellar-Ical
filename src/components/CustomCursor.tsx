'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const trailRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.matchMedia('(pointer: coarse)').matches) return;

        const cursor = cursorRef.current;
        const trail = trailRef.current;
        if (!cursor || !trail) return;

        let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
        let mx = tx, my = ty;

        const onMouseMove = (e: MouseEvent) => {
            mx = e.clientX;
            my = e.clientY;
            cursor.style.left = mx + 'px';
            cursor.style.top = my + 'px';
        };

        let rafId: number;
        const animTrail = () => {
            tx += (mx - tx) * 0.12;
            ty += (my - ty) * 0.12;
            trail.style.left = tx + 'px';
            trail.style.top = ty + 'px';
            rafId = requestAnimationFrame(animTrail);
        };

        document.addEventListener('mousemove', onMouseMove);
        rafId = requestAnimationFrame(animTrail);

        return () => {
            document.removeEventListener('mousemove', onMouseMove);
            cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <>
            <div id="cursor" ref={cursorRef} />
            <div id="cursor-trail" ref={trailRef} />
        </>
    );
}
