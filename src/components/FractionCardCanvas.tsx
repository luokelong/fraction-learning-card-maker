import React from 'react';
import type {
  FractionCardItem,
  HostTier,
  PaperConfig,
  PracticeMode,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black-and-white rings for economical printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#64748B]', 'bg-[#1E293B]'],
  },
  {
    id: 'rainbow-spectrum',
    name: 'Rainbow Spectrum',
    description: 'Vibrant 12-color ring progression with charcoal shading',
    isPro: true,
    swatchClasses: ['bg-[#E84C72]', 'bg-[#E9D93B]', 'bg-[#4E9393]'],
  },
  {
    id: 'soft-classroom',
    name: 'Soft Classroom',
    description: 'Calming Montessori pastel tones on warm white paper',
    isPro: true,
    swatchClasses: ['bg-[#FDFBF7]', 'bg-[#E3A494]', 'bg-[#8ABAB0]'],
  },
  {
    id: 'classic-editorial',
    name: 'Classic Editorial',
    description: 'Deep navy & warm gold accents with classic serif numerals',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#C5A059]'],
  },
];

interface FractionThemePalette {
  pageFill: string;
  centerFill: string;
  ringColors: readonly string[];
  wholeFill: string;
  shadedFill: string;
  dividerStroke: string;
  dividerWidth: number;
  outerRingStroke: string | null;
  outerRingStrokeWidth: number;
  innerRingStroke: string | null;
  innerRingStrokeWidth: number;
  textFill: string;
  mutedTextFill: string;
  boxStroke: string;
  cutLineStroke: string;
  headerRuleStroke: string;
  titleFont: string;
  numberFont: string;
  metaFont: string;
  centerHeader: boolean;
}

const THEME_PALETTES: Record<ThemeId, FractionThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    centerFill: '#FFFFFF',
    ringColors: [
      '#E2E8F0',
      '#FFFFFF',
      '#FFFFFF',
      '#FFFFFF',
      '#FFFFFF',
      '#FFFFFF',
      '#FFFFFF',
      '#FFFFFF',
      '#FFFFFF',
      '#FFFFFF',
      '#FFFFFF',
      '#FFFFFF',
    ],
    wholeFill: '#CBD5E1',
    shadedFill: '#64748B',
    dividerStroke: '#1E293B',
    dividerWidth: 1.05,
    outerRingStroke: '#1E293B',
    outerRingStrokeWidth: 1.2,
    innerRingStroke: '#1E293B',
    innerRingStrokeWidth: 1.15,
    textFill: '#0F172A',
    mutedTextFill: '#64748B',
    boxStroke: '#334155',
    cutLineStroke: '#94A3B8',
    headerRuleStroke: '#CBD5E1',
    titleFont: '"Helvetica", Arial, sans-serif',
    numberFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    centerHeader: false,
  },
  'rainbow-spectrum': {
    pageFill: '#FFFFFF',
    centerFill: '#FFFFFF',
    ringColors: [
      '#E84C72',
      '#ED7371',
      '#F28C48',
      '#F7B54B',
      '#E9D93B',
      '#B8D679',
      '#88AF6F',
      '#6EB49D',
      '#4E9393',
      '#6484A6',
      '#7372B4',
      '#997EB8',
    ],
    wholeFill: '#E84C72',
    shadedFill: '#686A6D',
    dividerStroke: '#FFFFFF',
    dividerWidth: 1.75,
    outerRingStroke: null,
    outerRingStrokeWidth: 0,
    innerRingStroke: null,
    innerRingStrokeWidth: 0,
    textFill: '#1F2937',
    mutedTextFill: '#64748B',
    boxStroke: '#374151',
    cutLineStroke: '#94A3B8',
    headerRuleStroke: '#E2E8F0',
    titleFont: '"Helvetica", Arial, sans-serif',
    numberFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    centerHeader: false,
  },
  'soft-classroom': {
    pageFill: '#FDFBF7',
    centerFill: '#FDFBF7',
    ringColors: [
      '#D98A95',
      '#E3A494',
      '#EAB98A',
      '#ECD08A',
      '#D9D68A',
      '#B7CF9B',
      '#96BF9E',
      '#8ABAB0',
      '#84ABB8',
      '#90A3C2',
      '#A69CC4',
      '#BE9EC2',
    ],
    wholeFill: '#D98A95',
    shadedFill: '#5B6470',
    dividerStroke: '#FDFBF7',
    dividerWidth: 1.75,
    outerRingStroke: null,
    outerRingStrokeWidth: 0,
    innerRingStroke: null,
    innerRingStrokeWidth: 0,
    textFill: '#2B3440',
    mutedTextFill: '#6E7781',
    boxStroke: '#4B5563',
    cutLineStroke: '#B5AEA3',
    headerRuleStroke: '#E6DFD3',
    titleFont: '"Helvetica", Arial, sans-serif',
    numberFont: '"Helvetica", Arial, sans-serif',
    metaFont: '"Courier", monospace',
    centerHeader: false,
  },
  'classic-editorial': {
    pageFill: '#FFFFFF',
    centerFill: '#FFFFFF',
    ringColors: [
      '#1B365D',
      '#DFC99B',
      '#CBD7E6',
      '#E6D3AA',
      '#C5D3E2',
      '#DFC99B',
      '#CBD7E6',
      '#E6D3AA',
      '#C5D3E2',
      '#DFC99B',
      '#CBD7E6',
      '#E6D3AA',
    ],
    wholeFill: '#1B365D',
    shadedFill: '#1B365D',
    dividerStroke: '#FFFFFF',
    dividerWidth: 1.6,
    outerRingStroke: '#1B365D',
    outerRingStrokeWidth: 0.75,
    innerRingStroke: '#1B365D',
    innerRingStrokeWidth: 0.75,
    textFill: '#1B365D',
    mutedTextFill: '#5C6F87',
    boxStroke: '#1B365D',
    cutLineStroke: '#94A3B8',
    headerRuleStroke: '#C5A059',
    titleFont: '"Times", Georgia, serif',
    numberFont: '"Times", Georgia, serif',
    metaFont: '"Times", Georgia, serif',
    centerHeader: true,
  },
};

function fmt(n: number): string {
  return n.toFixed(3);
}

function buildAnnularSectorPath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startAngle: number,
  endAngle: number
): string {
  const cos0 = Math.cos(startAngle);
  const sin0 = Math.sin(startAngle);
  const cos1 = Math.cos(endAngle);
  const sin1 = Math.sin(endAngle);

  const ox0 = cx + outerR * cos0;
  const oy0 = cy + outerR * sin0;
  const ox1 = cx + outerR * cos1;
  const oy1 = cy + outerR * sin1;

  const ix1 = cx + innerR * cos1;
  const iy1 = cy + innerR * sin1;
  const ix0 = cx + innerR * cos0;
  const iy0 = cy + innerR * sin0;

  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

  return [
    `M ${fmt(ox0)} ${fmt(oy0)}`,
    `A ${fmt(outerR)} ${fmt(outerR)} 0 ${largeArc} 1 ${fmt(ox1)} ${fmt(oy1)}`,
    `L ${fmt(ix1)} ${fmt(iy1)}`,
    `A ${fmt(innerR)} ${fmt(innerR)} 0 ${largeArc} 0 ${fmt(ix0)} ${fmt(iy0)}`,
    'Z',
  ].join(' ');
}

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

export interface FractionCardCanvasProps {
  cards: FractionCardItem[];
  practiceMode: PracticeMode;
  showCutLines: boolean;
  includeAnswerKey: boolean;
  showHeader: boolean;
  sheetTitle: string;
  showStudentMeta: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

interface SheetPageSpec {
  key: string;
  pageNumber: number;
  isAnswerKey: boolean;
  effectiveMode: PracticeMode;
}

export function FractionCardCanvas({
  cards,
  practiceMode,
  showCutLines,
  includeAnswerKey,
  showHeader,
  sheetTitle,
  showStudentMeta,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: FractionCardCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const shouldRenderAnswerKey = includeAnswerKey && practiceMode !== 'reference';
  const pages: SheetPageSpec[] = shouldRenderAnswerKey
    ? [
        {
          key: `${paper.id}-practice`,
          pageNumber: 1,
          isAnswerKey: false,
          effectiveMode: practiceMode,
        },
        {
          key: `${paper.id}-answer-key`,
          pageNumber: 2,
          isAnswerKey: true,
          effectiveMode: 'reference',
        },
      ]
    : [
        {
          key: `${paper.id}-practice`,
          pageNumber: 1,
          isAnswerKey: false,
          effectiveMode: practiceMode,
        },
      ];

  const pageCount = pages.length;
  const { widthPt, heightPt, marginPt } = paper;
  const innerLeft = marginPt;
  const innerRight = widthPt - marginPt;
  const innerW = widthPt - marginPt * 2;
  const centerX = widthPt / 2;
  const footerY = heightPt - marginPt - 4;
  const gridBottom = heightPt - marginPt - 20;

  const displayTitle = clampText(sheetTitle || 'Fraction Learning Cards', 52);
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <>
      {pages.map((page, pageIndex) => {
        const hasVisibleHeader = showHeader || page.isAnswerKey;
        let headerBlockHeight = 0;

        if (showHeader) {
          headerBlockHeight = showStudentMeta && !page.isAnswerKey ? 62 : 40;
        } else if (page.isAnswerKey) {
          headerBlockHeight = 26;
        }

        const gridTop = hasVisibleHeader ? marginPt + headerBlockHeight + 8 : marginPt + 6;
        const gridH = gridBottom - gridTop;
        const cols = 3;
        const rows = 4;
        const cellW = innerW / cols;
        const cellH = gridH / rows;
        const radiusFactor = showCutLines ? 0.37 : 0.405;
        const outerR = Math.min(cellW, cellH) * radiusFactor;
        const innerR = outerR * 0.425;

        const barW = outerR * 0.31;
        const barH = Math.max(1.8, outerR * 0.032);
        const numFontSize = outerR * 0.255;
        const wholeFontSize = outerR * 0.34;
        const boxW = outerR * 0.285;
        const boxH = outerR * 0.305;
        const boxRadius = Math.max(2.6, outerR * 0.048);

        return (
          <div
            key={page.key}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={
                page.isAnswerKey
                  ? `${displayTitle} - Answer Key (Page ${page.pageNumber} of ${pageCount})`
                  : `${displayTitle} - Page ${page.pageNumber} of ${pageCount}`
              }
            >
              {/* Full-bleed flat paper background */}
              <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

              {/* Optional Sheet Header / Answer Key Heading */}
              {showHeader ? (
                <g>
                  <text
                    x={palette.centerHeader ? centerX : innerLeft}
                    y={marginPt + 20}
                    fill={palette.textFill}
                    fontFamily={palette.titleFont}
                    fontSize={20}
                    fontWeight={700}
                    textAnchor={palette.centerHeader ? 'middle' : 'start'}
                    dominantBaseline="alphabetic"
                  >
                    {page.isAnswerKey ? `${displayTitle} — Answer Key` : displayTitle}
                  </text>

                  {!page.isAnswerKey && showStudentMeta ? (
                    <g>
                      <text
                        x={innerLeft}
                        y={marginPt + 46}
                        fill={palette.mutedTextFill}
                        fontFamily={palette.titleFont}
                        fontSize={10.5}
                        fontWeight={400}
                        dominantBaseline="alphabetic"
                      >
                        Name:
                      </text>
                      <line
                        x1={innerLeft + 36}
                        y1={marginPt + 48}
                        x2={innerLeft + innerW * 0.56}
                        y2={marginPt + 48}
                        stroke={palette.headerRuleStroke}
                        strokeWidth={0.9}
                      />

                      <text
                        x={innerLeft + innerW * 0.64}
                        y={marginPt + 46}
                        fill={palette.mutedTextFill}
                        fontFamily={palette.titleFont}
                        fontSize={10.5}
                        fontWeight={400}
                        dominantBaseline="alphabetic"
                      >
                        Date:
                      </text>
                      <line
                        x1={innerLeft + innerW * 0.64 + 32}
                        y1={marginPt + 48}
                        x2={innerRight}
                        y2={marginPt + 48}
                        stroke={palette.headerRuleStroke}
                        strokeWidth={0.9}
                      />
                    </g>
                  ) : (
                    <line
                      x1={innerLeft}
                      y1={marginPt + 32}
                      x2={innerRight}
                      y2={marginPt + 32}
                      stroke={palette.headerRuleStroke}
                      strokeWidth={0.85}
                    />
                  )}
                </g>
              ) : page.isAnswerKey ? (
                <g>
                  <text
                    x={centerX}
                    y={marginPt + 15}
                    fill={palette.textFill}
                    fontFamily={palette.titleFont}
                    fontSize={13}
                    fontWeight={700}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    Answer Key
                  </text>
                  <line
                    x1={centerX - 42}
                    y1={marginPt + 22}
                    x2={centerX + 42}
                    y2={marginPt + 22}
                    stroke={palette.headerRuleStroke}
                    strokeWidth={0.9}
                  />
                </g>
              ) : null}

              {/* Optional Cut-Out Flashcard Dashed Trim Grid */}
              {showCutLines ? (
                <g>
                  <rect
                    x={innerLeft}
                    y={gridTop}
                    width={innerW}
                    height={gridH}
                    fill="none"
                    stroke={palette.cutLineStroke}
                    strokeWidth={0.75}
                    strokeDasharray="4 3"
                  />
                  {[1, 2].map((colIdx) => {
                    const lx = innerLeft + colIdx * cellW;
                    return (
                      <line
                        key={`vcut-${colIdx}`}
                        x1={lx}
                        y1={gridTop}
                        x2={lx}
                        y2={gridBottom}
                        stroke={palette.cutLineStroke}
                        strokeWidth={0.75}
                        strokeDasharray="4 3"
                      />
                    );
                  })}
                  {[1, 2, 3].map((rowIdx) => {
                    const ly = gridTop + rowIdx * cellH;
                    return (
                      <line
                        key={`hcut-${rowIdx}`}
                        x1={innerLeft}
                        y1={ly}
                        x2={innerRight}
                        y2={ly}
                        stroke={palette.cutLineStroke}
                        strokeWidth={0.75}
                        strokeDasharray="4 3"
                      />
                    );
                  })}
                  {/* Minimal vector scissors guide at top-left cut intersection */}
                  <g>
                    <circle
                      cx={innerLeft + 4.5}
                      cy={gridTop - 6.5}
                      r={2.1}
                      fill="none"
                      stroke={palette.cutLineStroke}
                      strokeWidth={0.85}
                    />
                    <circle
                      cx={innerLeft + 4.5}
                      cy={gridTop - 1.5}
                      r={2.1}
                      fill="none"
                      stroke={palette.cutLineStroke}
                      strokeWidth={0.85}
                    />
                    <line
                      x1={innerLeft + 6.4}
                      y1={gridTop - 5.6}
                      x2={innerLeft + 14}
                      y2={gridTop - 2.2}
                      stroke={palette.cutLineStroke}
                      strokeWidth={0.85}
                    />
                    <line
                      x1={innerLeft + 6.4}
                      y1={gridTop - 2.4}
                      x2={innerLeft + 14}
                      y2={gridTop - 5.8}
                      stroke={palette.cutLineStroke}
                      strokeWidth={0.85}
                    />
                  </g>
                </g>
              ) : null}

              {/* 3 × 4 Fraction Donut Rings */}
              {cards.map((card, cardIdx) => {
                const col = cardIdx % cols;
                const row = Math.floor(cardIdx / cols);
                const cx = innerLeft + col * cellW + cellW / 2;
                const cy = gridTop + row * cellH + cellH / 2;

                const ringColor =
                  palette.ringColors[card.colorIndex % palette.ringColors.length];
                const isWhole = card.denominator === 1;

                const hideWhole =
                  isWhole &&
                  (page.effectiveMode === 'fill-numerator' ||
                    page.effectiveMode === 'fill-both');
                const hideNumerator =
                  !isWhole &&
                  (page.effectiveMode === 'fill-numerator' ||
                    page.effectiveMode === 'fill-both');
                const hideDenominator =
                  !isWhole &&
                  (page.effectiveMode === 'fill-denominator' ||
                    page.effectiveMode === 'fill-both');

                const topSlotCenterY = cy - outerR * 0.195;
                const botSlotCenterY = cy + outerR * 0.21;
                const barY = cy - barH / 2;

                return (
                  <g key={`${page.key}-${card.id}-${cardIdx}`}>
                    {isWhole ? (
                      <g>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={outerR}
                          fill={palette.wholeFill}
                          stroke={palette.outerRingStroke ?? 'none'}
                          strokeWidth={palette.outerRingStrokeWidth}
                        />
                        <circle
                          cx={cx}
                          cy={cy}
                          r={innerR}
                          fill={palette.centerFill}
                          stroke={palette.innerRingStroke ?? 'none'}
                          strokeWidth={palette.innerRingStrokeWidth}
                        />
                      </g>
                    ) : (
                      <g>
                        {/* Annular fraction sectors clockwise starting at 12 o'clock */}
                        {Array.from({ length: card.denominator }, (_, sliceIdx) => {
                          const startAngle =
                            -Math.PI / 2 + (sliceIdx / card.denominator) * Math.PI * 2;
                          const endAngle =
                            -Math.PI / 2 + ((sliceIdx + 1) / card.denominator) * Math.PI * 2;
                          const isShaded = sliceIdx < card.numerator;
                          const sectorPath = buildAnnularSectorPath(
                            cx,
                            cy,
                            innerR,
                            outerR,
                            startAngle,
                            endAngle
                          );

                          return (
                            <path
                              key={`slice-${sliceIdx}`}
                              d={sectorPath}
                              fill={isShaded ? palette.shadedFill : ringColor}
                              stroke="none"
                            />
                          );
                        })}

                        {/* Crisp radial divider lines */}
                        {Array.from({ length: card.denominator }, (_, spokeIdx) => {
                          const angle =
                            -Math.PI / 2 + (spokeIdx / card.denominator) * Math.PI * 2;
                          const cosA = Math.cos(angle);
                          const sinA = Math.sin(angle);
                          const rStart = palette.outerRingStroke ? innerR : innerR - 0.5;
                          const rEnd = palette.outerRingStroke ? outerR : outerR + 0.6;
                          return (
                            <line
                              key={`spoke-${spokeIdx}`}
                              x1={cx + rStart * cosA}
                              y1={cy + rStart * sinA}
                              x2={cx + rEnd * cosA}
                              y2={cy + rEnd * sinA}
                              stroke={palette.dividerStroke}
                              strokeWidth={palette.dividerWidth}
                            />
                          );
                        })}

                        {/* Optional outer perimeter stroke (Ink Saver / Classic Editorial) */}
                        {palette.outerRingStroke ? (
                          <circle
                            cx={cx}
                            cy={cy}
                            r={outerR}
                            fill="none"
                            stroke={palette.outerRingStroke}
                            strokeWidth={palette.outerRingStrokeWidth}
                          />
                        ) : null}

                        {/* Clean centered white inner hole */}
                        <circle
                          cx={cx}
                          cy={cy}
                          r={innerR}
                          fill={palette.centerFill}
                          stroke={palette.innerRingStroke ?? 'none'}
                          strokeWidth={palette.innerRingStrokeWidth}
                        />
                      </g>
                    )}

                    {/* Center Fraction Notation */}
                    {isWhole ? (
                      hideWhole ? (
                        <rect
                          x={cx - (boxW * 1.1) / 2}
                          y={cy - (boxH * 1.1) / 2}
                          width={boxW * 1.1}
                          height={boxH * 1.1}
                          rx={boxRadius}
                          ry={boxRadius}
                          fill="none"
                          stroke={palette.boxStroke}
                          strokeWidth={1.3}
                          strokeDasharray="2.8 1.8"
                        />
                      ) : (
                        <text
                          x={cx}
                          y={cy + wholeFontSize * 0.35}
                          fill={palette.textFill}
                          fontFamily={palette.numberFont}
                          fontSize={wholeFontSize}
                          fontWeight={700}
                          textAnchor="middle"
                          dominantBaseline="alphabetic"
                        >
                          1
                        </text>
                      )
                    ) : (
                      <g>
                        {/* Numerator slot */}
                        {hideNumerator ? (
                          <rect
                            x={cx - boxW / 2}
                            y={topSlotCenterY - boxH / 2}
                            width={boxW}
                            height={boxH}
                            rx={boxRadius}
                            ry={boxRadius}
                            fill="none"
                            stroke={palette.boxStroke}
                            strokeWidth={1.25}
                            strokeDasharray="2.6 1.7"
                          />
                        ) : (
                          <text
                            x={cx}
                            y={topSlotCenterY + numFontSize * 0.36}
                            fill={palette.textFill}
                            fontFamily={palette.numberFont}
                            fontSize={numFontSize}
                            fontWeight={700}
                            textAnchor="middle"
                            dominantBaseline="alphabetic"
                          >
                            {card.numerator}
                          </text>
                        )}

                        {/* Horizontal fraction bar */}
                        <rect
                          x={cx - barW / 2}
                          y={barY}
                          width={barW}
                          height={barH}
                          rx={barH / 2}
                          ry={barH / 2}
                          fill={palette.textFill}
                        />

                        {/* Denominator slot */}
                        {hideDenominator ? (
                          <rect
                            x={cx - boxW / 2}
                            y={botSlotCenterY - boxH / 2}
                            width={boxW}
                            height={boxH}
                            rx={boxRadius}
                            ry={boxRadius}
                            fill="none"
                            stroke={palette.boxStroke}
                            strokeWidth={1.25}
                            strokeDasharray="2.6 1.7"
                          />
                        ) : (
                          <text
                            x={cx}
                            y={botSlotCenterY + numFontSize * 0.36}
                            fill={palette.textFill}
                            fontFamily={palette.numberFont}
                            fontSize={numFontSize}
                            fontWeight={700}
                            textAnchor="middle"
                            dominantBaseline="alphabetic"
                          >
                            {card.denominator}
                          </text>
                        )}
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Conditional Free Theme Centered Watermark (Never rendered on Pro themes or Pro tier) */}
              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#999999"
                  fontFamily={palette.titleFont}
                  fontSize={8}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              {/* Quiet right-aligned page indicator only when multi-page Answer Key is active */}
              {pageCount > 1 ? (
                <text
                  x={innerRight}
                  y={footerY}
                  fill={palette.mutedTextFill}
                  fontFamily={palette.metaFont}
                  fontSize={8}
                  fontWeight={400}
                  textAnchor="end"
                  dominantBaseline="alphabetic"
                >
                  {page.isAnswerKey
                    ? `Answer Key · Page ${page.pageNumber} of ${pageCount}`
                    : `Worksheet · Page ${page.pageNumber} of ${pageCount}`}
                </text>
              ) : null}
            </svg>
          </div>
        );
      })}
    </>
  );
}
