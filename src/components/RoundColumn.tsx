import React from 'react';
import type { Team, Matchup } from '../types';
import { MatchupCard } from './MatchupCard';
import clsx from 'clsx';

interface RoundColumnProps {
    roundName: string;
    matchups: Matchup[];
    onSelectWinner: (matchupId: string, team: Team) => void;
    direction?: 'left' | 'right';
    roundNameClassName?: string;
    /** Tighter spacing for many matchups (e.g. Round of 32). */
    compact?: boolean;
}

export const RoundColumn: React.FC<RoundColumnProps> = ({
    roundName,
    matchups,
    onSelectWinner,
    direction = 'left',
    roundNameClassName,
    compact = false,
}) => {
    return (
        <div className={clsx("flex flex-col space-y-6 min-w-[14rem]", direction === 'right' && "items-end text-right")}>
            {roundName && (
                <div className={clsx(
                    "text-xs font-black uppercase tracking-[0.3em] mb-6 border-b-2 border-neutral-800 pb-3 w-full",
                    direction === 'right' ? "text-right" : "text-left",
                    roundNameClassName || "text-neutral-500"
                )}>
                    {roundName}
                </div>
            )}
            <div className={clsx("flex flex-col flex-grow", compact ? "space-y-2 justify-start" : "justify-around space-y-12")}>
                {matchups.map((matchup) => (
                    <div key={matchup.id} className="flex flex-col justify-center">
                        <MatchupCard matchup={matchup} onSelectWinner={onSelectWinner} direction={direction} />
                    </div>
                ))}
            </div>
        </div>
    );
};
