import React from 'react';
import clsx from 'clsx';
import type { Bracket as BracketType, Team } from '../types';
import { BracketTreeColumn } from './BracketTreeColumn';
import { BracketConnector, CONNECTOR_WIDTH } from './BracketConnector';
import { ROUND_LABEL_HEIGHT } from './BracketTreeColumn';

/** MatchupCard is two rows of h-12 (48px) = 96px; use 100 so card fits and doesn’t overlap. */
const SLOT_HEIGHT = 100;

interface BracketTreeProps {
    bracket: BracketType;
    onSelectWinner: (matchupId: string, team: Team) => void;
    /** Optional round name overrides (by round index). */
    roundNames?: string[];
    roundNameClassName?: string;
    direction?: 'left' | 'right';
}

/**
 * Renders a bracket as a standard tree with connector lines between rounds.
 * Uses fixed slot heights so each round's matchups align with the next.
 */
export const BracketTree: React.FC<BracketTreeProps> = ({
    bracket,
    onSelectWinner,
    roundNames,
    roundNameClassName,
    direction = 'left',
}) => {
    const rounds = bracket.rounds;
    if (rounds.length === 0) return null;

    const firstRoundCount = Math.max(rounds[0].matchups.length, 1);
    const contentHeight = firstRoundCount * SLOT_HEIGHT;
    const totalHeight = contentHeight + ROUND_LABEL_HEIGHT;

    return (
        <div className={clsx('flex items-start gap-1', direction === 'right' && 'flex-row-reverse')}>
            {rounds.map((round, idx) => (
                <React.Fragment key={round.id}>
                    <BracketTreeColumn
                        roundName={roundNames?.[idx] ?? round.name}
                        matchups={round.matchups}
                        onSelectWinner={onSelectWinner}
                        totalHeight={totalHeight}
                        direction={direction}
                        roundNameClassName={roundNameClassName}
                    />
                    {idx < rounds.length - 1 && (
                        <div
                            className="shrink-0 flex flex-col justify-center"
                            style={{
                                width: CONNECTOR_WIDTH,
                                height: totalHeight,
                                transform: direction === 'right' ? 'scaleX(-1)' : undefined,
                            }}
                        >
                            <BracketConnector
                                contentHeight={contentHeight}
                                leftCount={round.matchups.length}
                                rightCount={rounds[idx + 1].matchups.length}
                                offsetY={ROUND_LABEL_HEIGHT}
                            />
                        </div>
                    )}
                </React.Fragment>
            ))}
        </div>
    );
};

