import React from 'react';
import type { Team, Matchup } from '../types';
import { MatchupCard } from './MatchupCard';
import clsx from 'clsx';

interface BracketTreeColumnProps {
    roundName: string;
    matchups: Matchup[];
    onSelectWinner: (matchupId: string, team: Team) => void;
    /** Total height of the column (px). Matchups are distributed evenly. */
    totalHeight: number;
    direction?: 'left' | 'right';
    roundNameClassName?: string;
}

export const ROUND_LABEL_HEIGHT = 40;

export const BracketTreeColumn: React.FC<BracketTreeColumnProps> = ({
    roundName,
    matchups,
    onSelectWinner,
    totalHeight,
    direction = 'left',
    roundNameClassName,
}) => {
    const contentHeight = totalHeight - (roundName ? ROUND_LABEL_HEIGHT : 0);
    const slotHeight = matchups.length > 0 ? contentHeight / matchups.length : 0;

    return (
        <div
            className={clsx(
                'flex flex-col shrink-0',
                direction === 'right' && 'items-end text-right'
            )}
            style={{ height: totalHeight }}
        >
            {roundName && (
                <div
                    className={clsx(
                        'text-xs font-black uppercase tracking-[0.3em] border-b-2 border-neutral-800 pb-2 w-full shrink-0',
                        direction === 'right' ? 'text-right' : 'text-left',
                        roundNameClassName || 'text-neutral-500'
                    )}
                    style={{ height: ROUND_LABEL_HEIGHT }}
                >
                    {roundName}
                </div>
            )}
            <div className="flex flex-col shrink-0 overflow-visible" style={{ height: contentHeight }}>
                {matchups.map((matchup) => (
                    <div
                        key={matchup.id}
                        className={clsx(
                            'flex items-center shrink-0 overflow-visible',
                            direction === 'right' && 'justify-end'
                        )}
                        style={{ height: slotHeight, minHeight: 100 }}
                    >
                        <MatchupCard
                            matchup={matchup}
                            onSelectWinner={onSelectWinner}
                            direction={direction}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
