import React, { useState, useMemo, useCallback } from 'react';
import type { Bracket as BracketType, Team, Matchup, GroupStanding } from '../types';
import { buildWorldCupBracketFromGroupStandings, getDefaultGroupStandings } from '../data/worldCup';
import { GroupStagePicker } from './GroupStagePicker';
import { RoundColumn } from './RoundColumn';
import { SubmissionForm } from './SubmissionForm';

export const WorldCupView: React.FC = () => {
    const [groupStandings, setGroupStandings] = useState<GroupStanding[]>(() => getDefaultGroupStandings());
    const initialBracket = useMemo(() => buildWorldCupBracketFromGroupStandings(groupStandings), []);
    const [bracket, setBracket] = useState<BracketType>(initialBracket);

    const handleStandingsChange = useCallback((next: GroupStanding[]) => {
        setGroupStandings(next);
        setBracket(buildWorldCupBracketFromGroupStandings(next));
    }, []);

    const handleSelectWinner = useCallback((matchupId: string, team: Team) => {
        setBracket(prev => {
            const newBracket = JSON.parse(JSON.stringify(prev));
            for (const round of newBracket.rounds) {
                const matchup = round.matchups.find((m: Matchup) => m.id === matchupId);
                if (matchup) {
                    matchup.winner = team;
                    if (matchup.nextMatchupId) {
                        const nextRound = newBracket.rounds.find((r: { id: number }) => r.id === round.id + 1);
                        if (nextRound) {
                            const nextMatchup = nextRound.matchups.find((m: Matchup) => m.id === matchup.nextMatchupId);
                            if (nextMatchup) {
                                if (matchup.nextMatchupSlot === 'team1') nextMatchup.team1 = team;
                                else nextMatchup.team2 = team;
                                if (nextMatchup.winner && nextMatchup.winner.id !== team.id) nextMatchup.winner = null;
                            }
                        }
                    }
                    break;
                }
            }
            return newBracket;
        });
    }, []);

    const champion = bracket.rounds[bracket.rounds.length - 1]?.matchups[0]?.winner ?? null;

    const r1 = bracket.rounds[0]?.matchups ?? [];
    const r2 = bracket.rounds[1]?.matchups ?? [];
    const r3 = bracket.rounds[2]?.matchups ?? [];
    const r4 = bracket.rounds[3]?.matchups ?? [];
    const r5 = bracket.rounds[4]?.matchups ?? [];

    return (
        <div className="flex flex-col items-center bg-neutral-900 p-8 min-w-max text-neutral-100 pb-32">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">
                    FIFA World Cup 2026
                </h2>
                <p className="text-pink-500 text-sm font-bold uppercase tracking-widest mt-1">48 teams → 12 groups → 32 knockout</p>
            </div>

            {/* Group stage */}
            <div className="w-full max-w-6xl mb-16 p-8 bg-black rounded-2xl border-2 border-neutral-800">
                <GroupStagePicker standings={groupStandings} onChange={handleStandingsChange} />
            </div>

            {/* Knockout bracket */}
            <div className="flex justify-center items-start gap-4 md:gap-6 w-full overflow-auto py-10 px-4">
                <RoundColumn
                    roundName="Round of 32"
                    matchups={r1}
                    onSelectWinner={handleSelectWinner}
                    direction="left"
                    roundNameClassName="text-pink-600 font-black italic"
                    compact
                />
                <RoundColumn
                    roundName="Round of 16"
                    matchups={r2}
                    onSelectWinner={handleSelectWinner}
                    direction="left"
                    roundNameClassName="text-pink-600 font-bold"
                />
                <RoundColumn
                    roundName="Quarter-finals"
                    matchups={r3}
                    onSelectWinner={handleSelectWinner}
                    direction="left"
                    roundNameClassName="text-pink-500 font-bold"
                />
                <div className="flex flex-col items-center gap-8 border-x-4 border-neutral-800 px-6 py-8 rounded-2xl bg-black/20">
                    <RoundColumn roundName="Semi-finals" matchups={r4} onSelectWinner={handleSelectWinner} />
                    <RoundColumn roundName="Final" matchups={r5} onSelectWinner={handleSelectWinner} />
                </div>
            </div>

            {/* Submission */}
            <div className="mt-16 p-16 bg-black border-t-8 border-pink-600 shadow-[0_0_100px_rgba(236,72,153,0.15)] w-full max-w-3xl rounded-3xl relative overflow-hidden z-10">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <img src="/logo.png" alt="" className="h-20 w-auto" />
                </div>
                <div className="text-center mb-12">
                    <h3 className="text-4xl font-black italic uppercase tracking-tighter text-white">Commit Your Predictions</h3>
                    <p className="text-pink-500 text-sm font-black uppercase tracking-[0.5em] mt-3">Splunk Sports | World Cup 2026</p>
                </div>
                {champion ? (
                    <SubmissionForm
                        tournament="worldcup"
                        bracket={bracket}
                        champion={champion}
                        groupStandings={groupStandings}
                    />
                ) : (
                    <div className="bg-neutral-900 p-10 rounded-2xl border-2 border-neutral-800 text-center backdrop-blur-xl">
                        <p className="text-neutral-500 font-black uppercase text-sm tracking-[0.3em]">Bracket Incomplete</p>
                        <p className="text-neutral-700 text-xs mt-4 italic">Pick group stage order, then complete all knockout match selections.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
