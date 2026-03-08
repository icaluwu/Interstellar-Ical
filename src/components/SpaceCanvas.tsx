'use client';

import { useEffect, useRef } from 'react';
import type { PlanetData } from './InfoPanel';

// ── Module-level types ──
interface Star {
    x: number; y: number; r: number; a: number;
    tw: number; sp: number; r2: number; g2: number; b2: number;
}
interface Comet {
    x: number; y: number; angle: number; speed: number;
    len: number; width: number; alpha: number; isWarm: boolean;
    life: number; maxLife: number;
}

export interface PlanetInternalData extends PlanetData {
    size: number;
    orbitRadius: number;
    speed: number;
    angle: number;
    glowColor: string;
    rings?: boolean;
    _screenX?: number;
    _screenY?: number;
    _screenR?: number;
    hovered?: boolean;
}

interface SpaceCanvasProps {
    planets: PlanetInternalData[];
    onPlanetClick: (planet: PlanetData) => void;
}

export default function SpaceCanvas({ planets, onPlanetClick }: SpaceCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const stateRef = useRef({
        planets: planets.map((p) => ({ ...p })),
        zoom: 1,
        targetZoom: 1,
        stars: [] as Star[],
        comets: [] as Comet[],
        sunPulse: 0,
        W: 0, H: 0, CX: 0, CY: 0,
        lastTime: 0,
    });

    const labelsContainerRef = useRef<HTMLDivElement>(null);
    const labelEls = useRef<Record<string, HTMLDivElement>>({});

    useEffect(() => {
        const canvas = canvasRef.current;
        const labelsContainer = labelsContainerRef.current;
        if (!canvas || !labelsContainer) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const state = stateRef.current;
        const dpr = window.devicePixelRatio || 1;

        // ── Build label DOM elements ──
        planets.forEach((p) => {
            if (labelEls.current[p.id]) return;
            const el = document.createElement('div');
            el.className = 'planet-label';
            el.textContent = p.name;
            el.id = 'label-' + p.id;
            labelsContainer.appendChild(el);
            labelEls.current[p.id] = el;
        });

        // ── Resize ──
        function resize() {
            const W = window.innerWidth;
            const H = window.innerHeight;
            canvas!.style.width = W + 'px';
            canvas!.style.height = H + 'px';
            canvas!.width = W * dpr;
            canvas!.height = H * dpr;
            ctx!.scale(dpr, dpr);
            state.W = W; state.H = H;
            state.CX = W / 2; state.CY = H / 2;
            initStars();
        }

        // ── Stars ──
        function initStars() {
            state.stars = Array.from({ length: 350 }, (): Star => {
                const warm = Math.random() > 0.85;
                return {
                    x: Math.random() * state.W, y: Math.random() * state.H,
                    r: Math.random() * 1.5 + 0.2, a: Math.random() * 0.9 + 0.1,
                    tw: Math.random() * Math.PI * 2, sp: Math.random() * 0.006 + 0.001,
                    r2: warm ? 255 : 180 + Math.floor(Math.random() * 40),
                    g2: warm ? 220 + Math.floor(Math.random() * 35) : 210 + Math.floor(Math.random() * 30),
                    b2: warm ? 160 + Math.floor(Math.random() * 40) : 255,
                };
            });
        }

        function drawStars() {
            for (const s of state.stars) {
                s.tw += s.sp;
                const a = s.a * (0.5 + 0.5 * Math.sin(s.tw));
                ctx!.beginPath();
                ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx!.fillStyle = `rgba(${s.r2},${s.g2},${s.b2},${a})`;
                ctx!.fill();
            }
        }

        // ── Comets ──
        function spawnComet() {
            const side = Math.floor(Math.random() * 4);
            let x = 0, y = 0, angle = 0;
            if (side === 0) { x = -60; y = Math.random() * state.H; angle = Math.random() * 0.5 - 0.1; }
            else if (side === 1) { x = state.W + 60; y = Math.random() * state.H; angle = Math.PI + Math.random() * 0.5 - 0.1; }
            else if (side === 2) { x = Math.random() * state.W; y = -60; angle = Math.PI / 2 + Math.random() * 0.6 - 0.3; }
            else { x = Math.random() * state.W; y = state.H + 60; angle = -Math.PI / 2 + Math.random() * 0.6 - 0.3; }
            const comet: Comet = {
                x, y, angle,
                speed: Math.random() * 5 + 3,
                len: Math.random() * 120 + 60,
                width: Math.random() * 1.5 + 0.5,
                alpha: Math.random() * 0.7 + 0.3,
                isWarm: Math.random() > 0.5,
                life: 0, maxLife: 120 + Math.random() * 80,
            };
            state.comets.push(comet);
        }

        function drawComets() {
            state.comets = state.comets.filter((c) => c.life < c.maxLife);
            for (const c of state.comets) {
                c.x += Math.cos(c.angle) * c.speed;
                c.y += Math.sin(c.angle) * c.speed;
                c.life++;
                const fade = Math.min(1, Math.min(c.life / 15, (c.maxLife - c.life) / 20));
                const a = c.alpha * fade;
                const tx2 = c.x - Math.cos(c.angle) * c.len;
                const ty2 = c.y - Math.sin(c.angle) * c.len;
                if (!isFinite(c.x) || !isFinite(c.y) || !isFinite(tx2) || !isFinite(ty2)) continue;
                const headColor = c.isWarm ? `rgba(255,230,160,${a})` : `rgba(160,220,255,${a})`;
                const grad = ctx!.createLinearGradient(c.x, c.y, tx2, ty2);
                grad.addColorStop(0, headColor);
                grad.addColorStop(1, 'rgba(0,0,0,0)');
                ctx!.beginPath(); ctx!.moveTo(c.x, c.y); ctx!.lineTo(tx2, ty2);
                ctx!.strokeStyle = grad; ctx!.lineWidth = c.width; ctx!.lineCap = 'round'; ctx!.stroke();
                ctx!.beginPath(); ctx!.arc(c.x, c.y, c.width * 2.5, 0, Math.PI * 2);
                ctx!.fillStyle = `rgba(255,255,255,${a * 0.7})`; ctx!.fill();
            }
        }

        // ── Sun ──
        function drawSun() {
            state.sunPulse += 0.015;
            const pulse = Math.sin(state.sunPulse) * 0.04 + 1;
            const r = 52 * state.zoom;
            const { CX, CY } = state;
            for (let i = 4; i >= 1; i--) {
                const cr = ctx!.createRadialGradient(CX, CY, r * 0.6, CX, CY, r * (1 + i * 0.45) * pulse);
                cr.addColorStop(0, `rgba(255,180,0,${0.06 / i})`);
                cr.addColorStop(1, 'rgba(255,100,0,0)');
                ctx!.beginPath(); ctx!.arc(CX, CY, r * (1 + i * 0.45) * pulse, 0, Math.PI * 2);
                ctx!.fillStyle = cr; ctx!.fill();
            }
            const g = ctx!.createRadialGradient(CX - r * 0.25, CY - r * 0.25, 0, CX, CY, r);
            g.addColorStop(0, '#fff9e6'); g.addColorStop(0.25, '#ffe566'); g.addColorStop(0.6, '#ff9a00'); g.addColorStop(1, '#cc4400');
            ctx!.beginPath(); ctx!.arc(CX, CY, r, 0, Math.PI * 2); ctx!.fillStyle = g; ctx!.fill();
            const sh = ctx!.createRadialGradient(CX - r * 0.3, CY - r * 0.3, 0, CX - r * 0.1, CY - r * 0.1, r * 0.7);
            sh.addColorStop(0, 'rgba(255,255,200,0.3)'); sh.addColorStop(1, 'rgba(255,150,0,0)');
            ctx!.beginPath(); ctx!.arc(CX, CY, r, 0, Math.PI * 2); ctx!.fillStyle = sh; ctx!.fill();
            ctx!.font = `bold ${9 * state.zoom}px Orbitron, monospace`;
            ctx!.textAlign = 'center'; ctx!.fillStyle = 'rgba(255,220,120,0.8)';
            ctx!.fillText('YOU', CX, CY + r + 18 * state.zoom);
        }

        // ── Orbit ──
        function drawOrbit(radius: number) {
            ctx!.beginPath(); ctx!.arc(state.CX, state.CY, radius * state.zoom, 0, Math.PI * 2);
            ctx!.strokeStyle = 'rgba(100,150,220,0.1)'; ctx!.lineWidth = 1;
            ctx!.setLineDash([4, 8]); ctx!.stroke(); ctx!.setLineDash([]);
        }

        // ── Colour helpers ──
        function lighten(hex: string, amt: number) {
            const n = parseInt(hex.slice(1), 16);
            return `rgb(${Math.min(255, (n >> 16) + amt)},${Math.min(255, ((n >> 8) & 0xff) + amt)},${Math.min(255, (n & 0xff) + amt)})`;
        }
        function darken(hex: string, amt: number) {
            const n = parseInt(hex.slice(1), 16);
            return `rgb(${Math.max(0, (n >> 16) - amt)},${Math.max(0, ((n >> 8) & 0xff) - amt)},${Math.max(0, (n & 0xff) - amt)})`;
        }

        // ── Planet ──
        function drawPlanet(p: PlanetInternalData) {
            const px = state.CX + Math.cos(p.angle) * p.orbitRadius * state.zoom;
            const py = state.CY + Math.sin(p.angle) * p.orbitRadius * state.zoom;
            const r = p.size * state.zoom;
            const og = ctx!.createRadialGradient(px, py, r * 0.5, px, py, r * 2.5);
            og.addColorStop(0, p.glowColor); og.addColorStop(1, 'rgba(0,0,0,0)');
            ctx!.beginPath(); ctx!.arc(px, py, r * 2.5, 0, Math.PI * 2); ctx!.fillStyle = og; ctx!.fill();
            if (p.rings) {
                ctx!.save(); ctx!.translate(px, py); ctx!.scale(1, 0.28);
                ctx!.beginPath(); ctx!.arc(0, 0, r * 2.0, 0, Math.PI * 2); ctx!.strokeStyle = p.color + '55'; ctx!.lineWidth = r * 0.35; ctx!.stroke();
                ctx!.beginPath(); ctx!.arc(0, 0, r * 2.5, 0, Math.PI * 2); ctx!.strokeStyle = p.color + '30'; ctx!.lineWidth = r * 0.2; ctx!.stroke();
                ctx!.restore();
            }
            const g = ctx!.createRadialGradient(px - r * 0.3, py - r * 0.3, 0, px, py, r);
            g.addColorStop(0, lighten(p.color, 60)); g.addColorStop(0.45, p.color); g.addColorStop(1, darken(p.color, 50));
            ctx!.beginPath(); ctx!.arc(px, py, r, 0, Math.PI * 2); ctx!.fillStyle = g; ctx!.fill();
            const sp = ctx!.createRadialGradient(px - r * 0.35, py - r * 0.35, 0, px - r * 0.1, py - r * 0.1, r * 0.75);
            sp.addColorStop(0, 'rgba(255,255,255,0.22)'); sp.addColorStop(1, 'rgba(255,255,255,0)');
            ctx!.beginPath(); ctx!.arc(px, py, r, 0, Math.PI * 2); ctx!.fillStyle = sp; ctx!.fill();
            if (p.hovered) {
                ctx!.beginPath(); ctx!.arc(px, py, r + 5, 0, Math.PI * 2);
                ctx!.strokeStyle = p.color; ctx!.lineWidth = 1.5; ctx!.globalAlpha = 0.7; ctx!.stroke(); ctx!.globalAlpha = 1;
            }
            p._screenX = px; p._screenY = py; p._screenR = r;
        }

        // ── Labels ──
        function updateLabels() {
            for (const p of state.planets) {
                const el = labelEls.current[p.id];
                if (!el || p._screenX == null) continue;
                el.style.left = p._screenX + 'px';
                el.style.top = (p._screenY! + p._screenR! + 10) + 'px';
                el.style.color = p.hovered ? p.color : 'rgba(180,210,255,0.6)';
                el.style.textShadow = p.hovered ? `0 0 12px ${p.color}` : 'none';
            }
        }

        // ── Main loop ──
        let rafId: number;
        function animate(time: number) {
            const dt = Math.min(time - (state.lastTime || time), 50);
            state.lastTime = time;
            state.zoom += (state.targetZoom - state.zoom) * 0.06;
            const { W, H, CX, CY } = state;
            ctx!.clearRect(0, 0, W, H);
            const bg = ctx!.createRadialGradient(CX, CY, 0, CX, CY, Math.max(W, H));
            bg.addColorStop(0, '#040818'); bg.addColorStop(0.5, '#020410'); bg.addColorStop(1, '#00010a');
            ctx!.fillStyle = bg; ctx!.fillRect(0, 0, W, H);
            drawStars();
            drawComets();
            for (const p of state.planets) drawOrbit(p.orbitRadius);
            drawSun();
            for (const p of state.planets) { p.angle += p.speed * dt; drawPlanet(p); }
            updateLabels();
            rafId = requestAnimationFrame(animate);
        }

        // ── Events ──
        const onWheel = (e: WheelEvent) => {
            state.targetZoom = Math.max(0.5, Math.min(1.8, state.targetZoom - e.deltaY * 0.001));
        };

        const onMouseMove = (e: MouseEvent) => {
            const rect = canvas!.getBoundingClientRect();
            const cx = e.clientX - rect.left, cy = e.clientY - rect.top;
            let anyHovered = false;
            for (const p of state.planets) {
                if (p._screenX == null) continue;
                const dx = cx - p._screenX!, dy = cy - p._screenY!;
                p.hovered = Math.sqrt(dx * dx + dy * dy) < (p._screenR || 0) + 8;
                if (p.hovered) {
                    anyHovered = true;
                    const cur = document.getElementById('cursor');
                    if (cur) { cur.style.width = '18px'; cur.style.height = '18px'; cur.style.background = p.color; cur.style.boxShadow = `0 0 16px ${p.color}`; }
                }
            }
            if (!anyHovered) {
                const cur = document.getElementById('cursor');
                if (cur) { cur.style.width = '10px'; cur.style.height = '10px'; cur.style.background = 'var(--accent)'; cur.style.boxShadow = '0 0 12px var(--accent)'; }
            }
        };

        const onClick = (e: MouseEvent) => {
            const rect = canvas!.getBoundingClientRect();
            const cx = e.clientX - rect.left, cy = e.clientY - rect.top;
            for (const p of state.planets) {
                if (p._screenX == null) continue;
                const dx = cx - p._screenX!, dy = cy - p._screenY!;
                if (Math.sqrt(dx * dx + dy * dy) < (p._screenR || 0) + 8) { onPlanetClick(p); return; }
            }
        };

        const onTouchEnd = (e: TouchEvent) => {
            e.preventDefault();
            const t = e.changedTouches[0];
            const rect = canvas!.getBoundingClientRect();
            const cx = t.clientX - rect.left, cy = t.clientY - rect.top;
            for (const p of state.planets) {
                if (p._screenX == null) continue;
                const dx = cx - p._screenX!, dy = cy - p._screenY!;
                if (Math.sqrt(dx * dx + dy * dy) < (p._screenR || 0) + 16) { onPlanetClick(p); return; }
            }
        };

        // ── Init ──
        resize();
        window.addEventListener('resize', resize);
        window.addEventListener('wheel', onWheel);
        canvas.addEventListener('mousemove', onMouseMove);
        canvas.addEventListener('click', onClick);
        canvas.addEventListener('touchend', onTouchEnd, { passive: false });
        spawnComet(); spawnComet();
        const cometInterval = setInterval(spawnComet, 2200);
        rafId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(rafId);
            clearInterval(cometInterval);
            window.removeEventListener('resize', resize);
            window.removeEventListener('wheel', onWheel);
            canvas.removeEventListener('mousemove', onMouseMove);
            canvas.removeEventListener('click', onClick);
            canvas.removeEventListener('touchend', onTouchEnd);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <>
            <canvas id="space-canvas" ref={canvasRef} />
            <div id="labels-container" ref={labelsContainerRef} />
        </>
    );
}
