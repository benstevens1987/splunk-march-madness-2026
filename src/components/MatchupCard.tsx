import React from 'react';
import type { Matchup, Team } from '../types';
import clsx from 'clsx';

interface MatchupCardProps {
    matchup: Matchup;
    onSelectWinner: (matchupId: string, team: Team) => void;
    direction?: 'left' | 'right';
}

export const MatchupCard: React.FC<MatchupCardProps> = ({ matchup, onSelectWinner, direction = 'left' }) => {
    const { team1, team2, winner } = matchup;

    const renderTeam = (team: Team | null, isTop: boolean) => {
        if (!team) {
            return (
                <div className={clsx(
                    "h-12 flex items-center px-4 text-xs font-black uppercase tracking-widest text-neutral-600 bg-neutral-950",
                    isTop ? "rounded-t border-b border-neutral-800" : "rounded-b",
                    direction === 'right' ? "justify-end" : "justify-start"
                )}>
                    TBD
                </div>
            );
        }

        const isWinner = winner?.id === team.id;
        const isSelected = isWinner;
        const isLost = winner && winner.id !== team.id;

        return (
            <button
                onClick={() => onSelectWinner(matchup.id, team)}
                className={clsx(
                    "w-full h-12 flex items-center gap-4 px-4 text-sm uppercase font-black tracking-tight transition-all duration-150",
                    isTop ? "rounded-t border-b border-neutral-800" : "rounded-b",
                    isSelected
                        ? "bg-pink-600 text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] z-10"
                        : "bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white",
                    isLost && "opacity-20 grayscale scale-[0.98]",
                    direction === 'right' ? "flex-row-reverse text-right" : "text-left",
                    isSelected && "scale-[1.02] shadow-xl"
                )}
            >
                <span className={clsx(
                    "font-mono text-xs w-5 opacity-70",
                    isSelected ? "text-white" : "text-pink-500"
                )}>
                    {team.seed}
                </span>
                <span className="truncate flex-grow">{team.name}</span>
            </button>
        );
    };

    return (
        <div className="w-56 border border-neutral-800 rounded-lg shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)] bg-black overflow-hidden hover:border-pink-600/50 transition-all hover:scale-[1.02] z-0">
            {renderTeam(team1, true)}
            {renderTeam(team2, false)}
        </div>
    );
};
