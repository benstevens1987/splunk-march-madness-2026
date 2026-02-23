import React from 'react';

/** Width of the connector strip between two round columns. */
const CONNECTOR_WIDTH = 28;

interface BracketConnectorProps {
    /** Height of the matchup content area (px). */
    contentHeight: number;
    /** Number of matchups in the left column. */
    leftCount: number;
    /** Number of matchups in the right column (should be leftCount / 2). */
    rightCount: number;
    /** Top offset (e.g. round label height) so connector aligns with column content. */
    offsetY?: number;
    /** Optional class for the SVG. */
    className?: string;
}

/**
 * Draws bracket tree lines: from each pair of left matchups, a vertical segment
 * joins them and a horizontal line goes to the corresponding right matchup.
 */
export const BracketConnector: React.FC<BracketConnectorProps> = ({
    contentHeight,
    leftCount,
    rightCount,
    offsetY = 0,
    className = '',
}) => {
    const leftSlotHeight = contentHeight / leftCount;
    const rightSlotHeight = contentHeight / rightCount;
    const svgHeight = contentHeight + offsetY;
    const w = CONNECTOR_WIDTH;
    const paths: string[] = [];

    for (let i = 0; i < rightCount; i++) {
        const leftTopCenter = offsetY + leftSlotHeight * (2 * i + 0.5);
        const leftBottomCenter = offsetY + leftSlotHeight * (2 * i + 1.5);
        const leftCenter = offsetY + leftSlotHeight * (2 * i + 1);
        const rightCenter = offsetY + rightSlotHeight * (i + 0.5);

        // Vertical on left from top matchup center to bottom matchup center
        paths.push(`M 0 ${leftTopCenter} L 0 ${leftBottomCenter}`);
        // Horizontal from left to right at the merge point
        paths.push(`M 0 ${leftCenter} L ${w} ${leftCenter}`);
        // Vertical on right from horizontal line to right matchup center
        if (Math.abs(leftCenter - rightCenter) > 0.5) {
            paths.push(`M ${w} ${leftCenter} L ${w} ${rightCenter}`);
        }
    }

    return (
        <svg
            width={w}
            height={svgHeight}
            className={`shrink-0 text-neutral-700 ${className}`}
            style={{ overflow: 'visible' }}
        >
            <path
                d={paths.join(' ')}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
            />
        </svg>
    );
};

export { CONNECTOR_WIDTH };
