import React, { useId, useState } from 'react';
import clayIcon from '../assets/resources/clay.jpg';
import cropIcon from '../assets/resources/crop.jpg';
import ironIcon from '../assets/resources/iron.jpg';
import woodIcon from '../assets/resources/wood.jpg';
import './VillageMap.css';

/** 4 typy surowców obsługiwane przez generyczne sloty na zewnętrznym pierścieniu */
export type ResourceType = 'wood' | 'clay' | 'iron' | 'crop';

/** Generyczne budynki dostępne w slotach w centrum osady (bez murów i punktu zbiórki) */
export type CenterBuildingType =
    | 'empty'
    | 'main_building'
    | 'warehouse'
    | 'granary'
    | 'barracks'
    | 'stable'
    | 'workshop'
    | 'academy'
    | 'smithy'
    | 'marketplace'
    | 'embassy'
    | 'cranny'
    | 'town_hall'
    | 'residence'
    | 'palace'
    | 'treasury'
    | 'trade_office'
    | 'hero_mansion'
    | 'sawmill'
    | 'brickyard'
    | 'iron_foundry'
    | 'grain_mill'
    | 'bakery';

/** Generyczny slot pola surowcowego (zewnętrzny pierścień, 18 pozycji: 0..17) */
export interface ResourceSlot {
    kind: 'resource';
    id: number;
    /** Pozycja na pierścieniu 0..17 zgodnie z ruchem wskazówek zegara od góry */
    position: number;
    name: string;
    resourceType: ResourceType;
    level: number;
}

/** Generyczny slot budynku w centrum osady (20 pozycji: 0 = środek, 1..5 = pierścień wewnętrzny, 6..19 = pierścień zewnętrzny przy murach — 14 slotów) */
export interface CenterSlot {
    kind: 'center';
    id: number;
    /** Pozycja w centrum 0..19 */
    position: number;
    name: string;
    buildingType: CenterBuildingType;
    level: number;
}

/** Unikalny slot murów — wyłącznie pierścień otaczający centrum osady */
export interface WallSlot {
    kind: 'wall';
    id: number;
    name: string;
    level: number;
}

/** Unikalny slot punktu zbiórki — wyłącznie łuk na pozycji przy centrum */
export interface RallyPointSlot {
    kind: 'rally_point';
    id: number;
    name: string;
    level: number;
}

export type VillageSlot = ResourceSlot | CenterSlot | WallSlot | RallyPointSlot;

export interface VillageMapProps {
    villageName: string;
    /** 18 generycznych slotów pól surowcowych (dowolny z 4 typów: wood, clay, iron, crop) */
    resourceSlots: ResourceSlot[];
    /** 20 generycznych slotów w centrum osady (1 centralny + 5 wewnętrznych + 14 przy murach) */
    centerSlots: CenterSlot[];
    /** Wyjątek: mury mogą istnieć wyłącznie w jednym miejscu — na pierścieniu wokół centrum */
    wallSlot: WallSlot;
    /** Wyjątek: punkt zbiórki może istnieć wyłącznie w jednym miejscu — jako łuk przy centrum */
    rallyPointSlot: RallyPointSlot;
    /** Opcjonalny identyfikator aktualnie zaznaczonego slotu */
    selectedSlotId?: number;
    /** Czy wyświetlać wskaźniki poziomów na slotach */
    showLevels?: boolean;
    onSelectSlot?: (slot: VillageSlot) => void;
}

const RESOURCE_ICONS: Record<ResourceType, string> = {
    wood: woodIcon,
    clay: clayIcon,
    iron: ironIcon,
    crop: cropIcon,
};

const RESOURCE_LABELS: Record<ResourceType, string> = {
    wood: 'Drewno',
    clay: 'Glina',
    iron: 'Żelazo',
    crop: 'Zboże',
};

const VIEW_CENTER = 500;

// Zewnętrzny pierścień 18 pól surowcowych
const RESOURCE_COUNT = 18;
const R_RESOURCE = 392;
const R_RES_HEX = 66;
const RESOURCE_ICON_SIZE = 70;

// Pierścień murów (wyjątek — jedno miejsce)
const R_WALL_OUTER = 294;
const R_WALL_TICKS = 283;
const R_WALL_MAIN = 272;
const R_WALL_INNER = 260;

// Centrum osady: 14 slotów na pierścieniu zewnętrznym + 5 wewnętrznych + 1 centralny + 1 łuk punktu zbiórki
const CENTER_OUTER_COUNT = 14;
const CENTER_OUTER_STEP_DEG = 360 / CENTER_OUTER_COUNT;
const R_CENTER_OUTER = 208;
const R_CENTER_INNER = 118;
const R_MAIN_HEX = 56;
const R_CTR_HEX = 32;

const INNER_RING_ANGLES = [-90, -30, 90, 150, 210]; // +30° zarezerwowane wyłącznie dla punktu zbiórki
const RALLY_ANGLE_DEG = 30;
const RALLY_ARC_HALF_SPAN_DEG = 24;
const RALLY_R_IN = 103;
const RALLY_R_OUT = 133;
// Symetryczne połączenia 6 wewnętrznych kierunków z najbliższymi slotami pierścienia 14-elementowego
const INNER_TO_OUTER_SPOKES: Array<{ innerAngle: number; outerIndex: number; isRally?: boolean }> = [
    { innerAngle: -90, outerIndex: 0 },
    { innerAngle: -30, outerIndex: 2 },
    { innerAngle: RALLY_ANGLE_DEG, outerIndex: 5, isRally: true },
    { innerAngle: 90, outerIndex: 7 },
    { innerAngle: 150, outerIndex: 9 },
    { innerAngle: 210, outerIndex: 12 },
];

function degToRad(deg: number): number {
    return (deg * Math.PI) / 180;
}

function polarToCartesian(radius: number, angleDeg: number): { x: number; y: number } {
    const rad = degToRad(angleDeg);
    return {
        x: VIEW_CENTER + radius * Math.cos(rad),
        y: VIEW_CENTER + radius * Math.sin(rad),
    };
}

/** Wierzchołki sześciokąta foremnego (domyślnie pointy-top, obracalny o rotationDeg) */
function hexPoints(cx: number, cy: number, radius: number, rotationDeg = 0): string {
    const points: string[] = [];
    for (let i = 0; i < 6; i++) {
        const angleRad = degToRad(-90 + rotationDeg + i * 60);
        const x = cx + radius * Math.cos(angleRad);
        const y = cy + radius * Math.sin(angleRad);
        points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
    }
    return points.join(' ');
}

/** Ścieżka SVG dla zakrzywionego łuku (punkt zbiórki) */
function describeArcRingSegment(
    innerRadius: number,
    outerRadius: number,
    startAngleDeg: number,
    endAngleDeg: number,
): string {
    const outerStart = polarToCartesian(outerRadius, startAngleDeg);
    const outerEnd = polarToCartesian(outerRadius, endAngleDeg);
    const innerEnd = polarToCartesian(innerRadius, endAngleDeg);
    const innerStart = polarToCartesian(innerRadius, startAngleDeg);
    const largeArc = endAngleDeg - startAngleDeg > 180 ? 1 : 0;

    return [
        `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
        `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
        `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
        `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
        'Z',
    ].join(' ');
}

function getCenterSlotGeometry(position: number): { x: number; y: number; radius: number; isMain: boolean } {
    if (position === 0) {
        return { x: VIEW_CENTER, y: VIEW_CENTER, radius: R_MAIN_HEX, isMain: true };
    }
    if (position >= 1 && position <= 5) {
        const angle = INNER_RING_ANGLES[position - 1];
        const pos = polarToCartesian(R_CENTER_INNER, angle);
        return { x: pos.x, y: pos.y, radius: R_CTR_HEX, isMain: false };
    }
    const outerIndex = position - 6;
    const angle = -90 + outerIndex * CENTER_OUTER_STEP_DEG;
    const pos = polarToCartesian(R_CENTER_OUTER, angle);
    return { x: pos.x, y: pos.y, radius: R_CTR_HEX, isMain: false };
}

function getSlotCategoryLabel(slot: VillageSlot): string {
    switch (slot.kind) {
        case 'resource':
            return `Pole surowcowe · ${RESOURCE_LABELS[slot.resourceType]}`;
        case 'center':
            return slot.buildingType === 'empty' ? 'Centrum osady · Wolny slot' : 'Centrum osady';
        case 'wall':
            return 'Mury · Stała pozycja';
        case 'rally_point':
            return 'Punkt zbiórki · Stała pozycja';
    }
}

function handleSlotKeyDown(
    event: React.KeyboardEvent<SVGGElement>,
    slot: VillageSlot,
    onSelectSlot?: (slot: VillageSlot) => void,
) {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onSelectSlot?.(slot);
    }
}

export const VillageMap: React.FC<VillageMapProps> = ({
    villageName,
    resourceSlots,
    centerSlots,
    wallSlot,
    rallyPointSlot,
    selectedSlotId,
    showLevels = true,
    onSelectSlot,
}) => {
    const uid = useId().replace(/:/g, '');
    const [hoveredSlot, setHoveredSlot] = useState<VillageSlot | null>(null);

    const selectedSlot: VillageSlot | null =
        selectedSlotId === undefined
            ? null
            : (resourceSlots.find((s) => s.id === selectedSlotId) ??
                centerSlots.find((s) => s.id === selectedSlotId) ??
                (wallSlot.id === selectedSlotId ? wallSlot : null) ??
                (rallyPointSlot.id === selectedSlotId ? rallyPointSlot : null));

    const activeSlot = hoveredSlot ?? selectedSlot;

    const outerCenterPositions = Array.from({ length: CENTER_OUTER_COUNT }, (_, i) =>
        polarToCartesian(R_CENTER_OUTER, -90 + i * CENTER_OUTER_STEP_DEG),
    );

    const rallyArcPath = describeArcRingSegment(
        RALLY_R_IN,
        RALLY_R_OUT,
        RALLY_ANGLE_DEG - RALLY_ARC_HALF_SPAN_DEG,
        RALLY_ANGLE_DEG + RALLY_ARC_HALF_SPAN_DEG,
    );
    const rallyMid = polarToCartesian((RALLY_R_IN + RALLY_R_OUT) / 2, RALLY_ANGLE_DEG);

    const wallBadgePos = polarToCartesian(R_WALL_MAIN, 90);

    return (
        <div className="village-map">
            <div className="village-map__header">
                <h3 className="village-map__title">Osada: {villageName}</h3>
                <span className="village-map__subtitle">
                    {resourceSlots.length} pól surowcowych · {centerSlots.length} slotów w centrum
                </span>
            </div>

            <svg
                className="village-map__svg"
                viewBox="0 0 1000 1000"
                role="img"
                aria-label={`Mapa osady ${villageName}`}
            >
                <defs>
                    <filter id="vm-glow-soft" x="-25%" y="-25%" width="150%" height="150%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <filter id="vm-glow-strong" x="-35%" y="-35%" width="170%" height="170%">
                        <feGaussianBlur stdDeviation="6" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    {Array.from({ length: RESOURCE_COUNT }, (_, pos) => {
                        const angle = -90 + pos * (360 / RESOURCE_COUNT);
                        const center = polarToCartesian(R_RESOURCE, angle);
                        return (
                            <clipPath key={pos} id={`${uid}-res-clip-${pos}`}>
                                <polygon points={hexPoints(center.x, center.y, R_RES_HEX - 4, pos * 20)} />
                            </clipPath>
                        );
                    })}
                </defs>

                {/* Linie łączące pola surowcowe z pierścieniem murów */}
                <g filter="url(#vm-glow-soft)">
                    {Array.from({ length: RESOURCE_COUNT }, (_, pos) => {
                        const angle = -90 + pos * (360 / RESOURCE_COUNT);
                        const inner = polarToCartesian(R_WALL_OUTER, angle);
                        const outer = polarToCartesian(R_RESOURCE - R_RES_HEX, angle);
                        return (
                            <line
                                key={`res-conn-${pos}`}
                                className="village-map__connector"
                                x1={inner.x}
                                y1={inner.y}
                                x2={outer.x}
                                y2={outer.y}
                            />
                        );
                    })}

                    {/* Połączenia zewnętrznego pierścienia 14 slotów przy murach */}
                    {outerCenterPositions.map((pos, i) => {
                        const next = outerCenterPositions[(i + 1) % outerCenterPositions.length];
                        return (
                            <line
                                key={`outer-conn-${i}`}
                                className="village-map__connector"
                                x1={pos.x}
                                y1={pos.y}
                                x2={next.x}
                                y2={next.y}
                            />
                        );
                    })}

                    {/* 6 promieni łączących heksagon centralny z pierścieniem wewnętrznym i pierścieniem przy murach */}
                    {INNER_TO_OUTER_SPOKES.map(({ innerAngle, outerIndex, isRally }) => {
                        const outerAngle = -90 + outerIndex * CENTER_OUTER_STEP_DEG;
                        const centerStart = polarToCartesian(R_MAIN_HEX, innerAngle);
                        const innerEnd = polarToCartesian(
                            isRally ? RALLY_R_IN : R_CENTER_INNER - R_CTR_HEX,
                            innerAngle,
                        );
                        const outerStart = polarToCartesian(
                            isRally ? RALLY_R_OUT : R_CENTER_INNER + R_CTR_HEX,
                            innerAngle,
                        );
                        const outerEnd = polarToCartesian(R_CENTER_OUTER - R_CTR_HEX, outerAngle);

                        return (
                            <React.Fragment key={`spoke-${innerAngle}`}>
                                <line
                                    className="village-map__connector"
                                    x1={centerStart.x}
                                    y1={centerStart.y}
                                    x2={innerEnd.x}
                                    y2={innerEnd.y}
                                />
                                <line
                                    className="village-map__connector"
                                    x1={outerStart.x}
                                    y1={outerStart.y}
                                    x2={outerEnd.x}
                                    y2={outerEnd.y}
                                />
                            </React.Fragment>
                        );
                    })}
                </g>

                {/* Pierścień murów — WYJĄTEK (wyłącznie jedno miejsce) */}
                <g
                    className={`village-map__slot${selectedSlotId === wallSlot.id ? ' village-map__slot--selected' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${wallSlot.name} (Poziom ${wallSlot.level})`}
                    onClick={() => onSelectSlot?.(wallSlot)}
                    onKeyDown={(e) => handleSlotKeyDown(e, wallSlot, onSelectSlot)}
                    onMouseEnter={() => setHoveredSlot(wallSlot)}
                    onMouseLeave={() => setHoveredSlot(null)}
                    onFocus={() => setHoveredSlot(wallSlot)}
                    onBlur={() => setHoveredSlot(null)}
                >
                    <title>{`${wallSlot.name} (Poziom ${wallSlot.level})`}</title>
                    <circle
                        className="village-map__ring-line village-map__wall-visual"
                        cx={VIEW_CENTER}
                        cy={VIEW_CENTER}
                        r={R_WALL_OUTER}
                        strokeWidth="1.6"
                        strokeOpacity="0.65"
                        filter="url(#vm-glow-soft)"
                    />
                    <circle
                        className="village-map__ring-line village-map__wall-visual"
                        cx={VIEW_CENTER}
                        cy={VIEW_CENTER}
                        r={R_WALL_TICKS}
                        strokeWidth="6"
                        strokeOpacity="0.32"
                        strokeDasharray="3 11"
                    />
                    <circle
                        className="village-map__ring-line village-map__wall-visual"
                        cx={VIEW_CENTER}
                        cy={VIEW_CENTER}
                        r={R_WALL_MAIN}
                        strokeWidth="2.8"
                        strokeOpacity="0.92"
                        filter="url(#vm-glow-soft)"
                    />
                    <circle
                        className="village-map__ring-line village-map__wall-visual"
                        cx={VIEW_CENTER}
                        cy={VIEW_CENTER}
                        r={R_WALL_INNER}
                        strokeWidth="1.4"
                        strokeOpacity="0.55"
                    />
                    <circle
                        className="village-map__wall-hit"
                        cx={VIEW_CENTER}
                        cy={VIEW_CENTER}
                        r={(R_WALL_OUTER + R_WALL_INNER) / 2}
                    />
                    {showLevels && wallSlot.level > 0 && (
                        <g>
                            <rect
                                className="village-map__level-pill"
                                x={wallBadgePos.x - 16}
                                y={wallBadgePos.y - 10}
                                width={32}
                                height={20}
                                rx={10}
                            />
                            <text className="village-map__level-text" x={wallBadgePos.x} y={wallBadgePos.y}>
                                {wallSlot.level}
                            </text>
                        </g>
                    )}
                </g>

                {/* Zewnętrzny pierścień 18 generycznych pól surowcowych (4 typy ikon JPG) */}
                {resourceSlots.map((slot) => {
                    const angle = -90 + slot.position * (360 / RESOURCE_COUNT);
                    const center = polarToCartesian(R_RESOURCE, angle);
                    const badgePos = polarToCartesian(R_RESOURCE - 54, angle);
                    const rotationDeg = slot.position * 20;
                    const isSelected = selectedSlotId === slot.id;

                    return (
                        <g
                            key={slot.id}
                            className={`village-map__slot${isSelected ? ' village-map__slot--selected' : ''}`}
                            role="button"
                            tabIndex={0}
                            aria-label={`${slot.name} (Poziom ${slot.level})`}
                            onClick={() => onSelectSlot?.(slot)}
                            onKeyDown={(e) => handleSlotKeyDown(e, slot, onSelectSlot)}
                            onMouseEnter={() => setHoveredSlot(slot)}
                            onMouseLeave={() => setHoveredSlot(null)}
                            onFocus={() => setHoveredSlot(slot)}
                            onBlur={() => setHoveredSlot(null)}
                        >
                            <title>{`${slot.name} (Poziom ${slot.level})`}</title>
                            <polygon
                                className="village-map__hex village-map__hex--resource"
                                points={hexPoints(center.x, center.y, R_RES_HEX, rotationDeg)}
                                filter="url(#vm-glow-soft)"
                            />
                            <image
                                className="village-map__resource-icon"
                                href={RESOURCE_ICONS[slot.resourceType]}
                                x={center.x - RESOURCE_ICON_SIZE / 2}
                                y={center.y - RESOURCE_ICON_SIZE / 2}
                                width={RESOURCE_ICON_SIZE}
                                height={RESOURCE_ICON_SIZE}
                                preserveAspectRatio="xMidYMid slice"
                                clipPath={`url(#${uid}-res-clip-${slot.position})`}
                            />
                            {showLevels && (
                                <g>
                                    <circle
                                        className="village-map__level-pill"
                                        cx={badgePos.x}
                                        cy={badgePos.y}
                                        r={11}
                                    />
                                    <text className="village-map__level-text" x={badgePos.x} y={badgePos.y}>
                                        {slot.level}
                                    </text>
                                </g>
                            )}
                        </g>
                    );
                })}

                {/* Punkt zbiórki — WYJĄTEK (wyłącznie łuk przy centrum) */}
                <g
                    className={`village-map__slot${selectedSlotId === rallyPointSlot.id ? ' village-map__slot--selected' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${rallyPointSlot.name} (Poziom ${rallyPointSlot.level})`}
                    onClick={() => onSelectSlot?.(rallyPointSlot)}
                    onKeyDown={(e) => handleSlotKeyDown(e, rallyPointSlot, onSelectSlot)}
                    onMouseEnter={() => setHoveredSlot(rallyPointSlot)}
                    onMouseLeave={() => setHoveredSlot(null)}
                    onFocus={() => setHoveredSlot(rallyPointSlot)}
                    onBlur={() => setHoveredSlot(null)}
                >
                    <title>{`${rallyPointSlot.name} (Poziom ${rallyPointSlot.level})`}</title>
                    <path
                        className="village-map__rally-arc"
                        d={rallyArcPath}
                        filter="url(#vm-glow-soft)"
                    />
                    {showLevels && rallyPointSlot.level > 0 && (
                        <text className="village-map__level-text" x={rallyMid.x} y={rallyMid.y}>
                            {rallyPointSlot.level}
                        </text>
                    )}
                </g>

                {/* Generyczne sloty budynków w centrum osady (20 pozycji: 1 + 5 + 14) */}
                {centerSlots.map((slot) => {
                    const { x, y, radius, isMain } = getCenterSlotGeometry(slot.position);
                    const isEmpty = slot.buildingType === 'empty';
                    const isSelected = selectedSlotId === slot.id;
                    const hexClass = isMain
                        ? 'village-map__hex village-map__hex--main'
                        : isEmpty
                            ? 'village-map__hex village-map__hex--empty'
                            : 'village-map__hex village-map__hex--built';

                    return (
                        <g
                            key={slot.id}
                            className={`village-map__slot${isSelected ? ' village-map__slot--selected' : ''}`}
                            role="button"
                            tabIndex={0}
                            aria-label={`${slot.name} (Poziom ${slot.level})`}
                            onClick={() => onSelectSlot?.(slot)}
                            onKeyDown={(e) => handleSlotKeyDown(e, slot, onSelectSlot)}
                            onMouseEnter={() => setHoveredSlot(slot)}
                            onMouseLeave={() => setHoveredSlot(null)}
                            onFocus={() => setHoveredSlot(slot)}
                            onBlur={() => setHoveredSlot(null)}
                        >
                            <title>{`${slot.name} (Poziom ${slot.level})`}</title>
                            <polygon
                                className={hexClass}
                                points={hexPoints(x, y, radius, 0)}
                                filter="url(#vm-glow-soft)"
                            />
                            {showLevels && (
                                <text
                                    className={
                                        isEmpty
                                            ? 'village-map__level-text village-map__level-text--muted'
                                            : isMain
                                                ? 'village-map__level-text village-map__level-text--center'
                                                : 'village-map__level-text village-map__level-text--slot'
                                    }
                                    x={x}
                                    y={y}
                                >
                                    {isEmpty ? '+' : slot.level}
                                </text>
                            )}
                        </g>
                    );
                })}
            </svg>

            <div className="village-map__status" aria-live="polite">
                {activeSlot ? (
                    <>
                        <span className="village-map__status-name">{activeSlot.name}</span>
                        <span className="village-map__status-meta">
                            {getSlotCategoryLabel(activeSlot)} · Poziom {activeSlot.level}
                        </span>
                    </>
                ) : (
                    <span className="village-map__status-placeholder">
                        Najedź lub wybierz slot, aby zobaczyć szczegóły
                    </span>
                )}
            </div>
        </div>
    );
};
