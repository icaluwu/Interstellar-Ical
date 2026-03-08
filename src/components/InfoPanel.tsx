'use client';

import { useEffect } from 'react';

export interface PlanetData {
    id: string;
    name: string;
    color: string;
    tag: string;
    title: string;
    content: string;
    chips: string[];
}

interface InfoPanelProps {
    planet: PlanetData | null;
    onClose: () => void;
}

export default function InfoPanel({ planet, onClose }: InfoPanelProps) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    return (
        <div id="info-panel" className={planet ? 'visible' : ''}>
            {planet && (
                <div
                    className="panel-inner"
                    style={{ ['--planet-color' as string]: planet.color }}
                >
                    <button className="close-btn" onClick={onClose} aria-label="Close">
                        ✕
                    </button>
                    <div className="panel-tag">{planet.tag}</div>
                    <div className="panel-title">{planet.title}</div>
                    <div
                        className="panel-divider"
                        style={{ background: planet.color }}
                    />
                    <div
                        className="panel-content"
                        dangerouslySetInnerHTML={{ __html: planet.content }}
                    />
                    <div className="panel-tags">
                        {planet.chips.map((chip) => (
                            <span
                                key={chip}
                                className="tag-chip"
                                style={{ borderColor: planet.color, color: planet.color }}
                            >
                                {chip}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
