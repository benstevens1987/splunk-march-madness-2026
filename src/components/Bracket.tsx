import React, { useState } from 'react';
import type { Bracket as BracketType, Team, Matchup } from '../types';
import { initialBracket } from '../data';
import { RoundColumn } from './RoundColumn';
import { SubmissionForm } from './SubmissionForm';

export const Bracket: React.FC = () => {
    const [bracket, setBracket] = useState<BracketType>(initialBracket);

    const handleSelectWinner = (matchupId: string, team: Team) => {
        const newBracket = JSON.parse(JSON.stringify(bracket));

        let found = false;
        for (const round of newBracket.rounds) {
            const matchup = round.matchups.find((m: Matchup) => m.id === matchupId);
            if (matchup) {
                matchup.winner = team;
                found = true;

                if (matchup.nextMatchupId) {
                    const nextRound = newBracket.rounds.find((r: any) => r.id === round.id + 1);
                    if (nextRound) {
                        const nextMatchup = nextRound.matchups.find((m: any) => m.id === matchup.nextMatchupId);
                        if (nextMatchup) {
                            if (matchup.nextMatchupSlot === 'team1') nextMatchup.team1 = team;
                            else nextMatchup.team2 = team;

                            if (nextMatchup.winner && nextMatchup.winner.id !== team.id) {
                                nextMatchup.winner = null;
                            }
                        }
                    }
                }
                break;
            }
        }

        if (found) setBracket(newBracket);
    };

    const getMatchupsByRegion = (roundId: number, regions: string[]) => {
        const round = bracket.rounds.find(r => r.id === roundId);
        if (!round) return [];
        return round.matchups.filter(m => {
            const teamRegion = m.team1?.region || m.team2?.region;
            return teamRegion && regions.includes(teamRegion);
        });
    };

    const getChampion = () => {
        const finalRound = bracket.rounds[bracket.rounds.length - 1];
        return finalRound.matchups[0].winner;
    };

    const champion = getChampion();

    return (
        <div className="flex flex-col items-center bg-neutral-900 p-8 min-w-max text-neutral-100 pb-32">
            {/* The Bracket Grid */}
            <div className="flex justify-center items-center gap-12 w-full h-[1100px] overflow-auto py-20 px-10 scrollbar-none">

                {/* LEFT SIDE: South & East */}
                <div className="flex gap-8 items-center h-full">
                    <RoundColumn
                        roundName="South / East R32"
                        matchups={getMatchupsByRegion(1, ['South', 'East'])}
                        onSelectWinner={handleSelectWinner}
                        direction="left"
                        roundNameClassName="text-pink-600 font-black italic underline decoration-2 underline-offset-8"
                    />
                    <RoundColumn
                        roundName="Sweet 16"
                        matchups={getMatchupsByRegion(2, ['South', 'East'])}
                        onSelectWinner={handleSelectWinner}
                        direction="left"
                        roundNameClassName="text-pink-500 font-bold italic"
                    />
                    <RoundColumn
                        roundName="Elite 8"
                        matchups={getMatchupsByRegion(3, ['South', 'East'])}
                        onSelectWinner={handleSelectWinner}
                        direction="left"
                        roundNameClassName="text-pink-400 font-bold"
                    />
                </div>

                {/* CENTER: Final Four and Championship */}
                <div className="flex flex-col items-center justify-center gap-16 w-[450px] border-x-4 border-neutral-800 px-12 bg-black/20 py-20 rounded-3xl backdrop-blur-sm">
                    <div className="flex flex-col items-center gap-12">
                        <div className="text-center">
                            <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">
                                March Madness 2026
                            </h2>
                            <span className="text-pink-600 block text-5xl font-black mt-2 uppercase italic tracking-widest drop-shadow-[0_0_15px_rgba(236,72,153,0.3)]">CHAMPIONSHIP</span>
                        </div>

                        {/* Final Four */}
                        <div className="flex flex-col gap-40 w-full mt-10">
                            <div className="p-8 bg-neutral-900 rounded-2xl border-2 border-neutral-800 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-2 h-full bg-pink-600 opacity-60 group-hover:opacity-100 transition-opacity"></div>
                                <h4 className="text-xs font-black text-neutral-500 mb-5 uppercase text-center tracking-[0.3em]">SEMIFINAL #1</h4>
                                <RoundColumn
                                    roundName=""
                                    matchups={[bracket.rounds[3].matchups[0]]}
                                    onSelectWinner={handleSelectWinner}
                                />
                            </div>
                            <div className="p-8 bg-neutral-900 rounded-2xl border-2 border-neutral-800 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-2 h-full bg-pink-600 opacity-60 group-hover:opacity-100 transition-opacity"></div>
                                <h4 className="text-xs font-black text-neutral-500 mb-5 uppercase text-center tracking-[0.3em]">SEMIFINAL #2</h4>
                                <RoundColumn
                                    roundName=""
                                    matchups={[bracket.rounds[3].matchups[1]]}
                                    onSelectWinner={handleSelectWinner}
                                />
                            </div>
                        </div>

                        {/* Champion Slot */}
                        <div className="mt-16 transform scale-150">
                            <h4 className="text-[10px] font-black text-pink-500 mb-4 uppercase text-center tracking-[0.4em] animate-pulse">2026 GRAND CHAMPION</h4>
                            <RoundColumn
                                roundName=""
                                matchups={[bracket.rounds[4].matchups[0]]}
                                onSelectWinner={handleSelectWinner}
                            />
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE: Midwest & West (Mirrored) */}
                <div className="flex flex-row-reverse gap-8 items-center h-full">
                    <RoundColumn
                        roundName="Midwest / West R32"
                        matchups={getMatchupsByRegion(1, ['Midwest', 'West'])}
                        onSelectWinner={handleSelectWinner}
                        direction="right"
                        roundNameClassName="text-pink-600 font-black italic underline decoration-2 underline-offset-8"
                    />
                    <RoundColumn
                        roundName="Sweet 16"
                        matchups={getMatchupsByRegion(2, ['Midwest', 'West'])}
                        onSelectWinner={handleSelectWinner}
                        direction="right"
                        roundNameClassName="text-pink-500 font-bold italic"
                    />
                    <RoundColumn
                        roundName="Elite 8"
                        matchups={getMatchupsByRegion(3, ['Midwest', 'West'])}
                        onSelectWinner={handleSelectWinner}
                        direction="right"
                        roundNameClassName="text-pink-400 font-bold"
                    />
                </div>
            </div>

            {/* SUBMISSION SECTION */}
            <div className="mt-32 p-16 bg-black border-t-8 border-pink-600 shadow-[0_0_100px_rgba(236,72,153,0.15)] w-full max-w-3xl rounded-3xl relative overflow-hidden z-10">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <img src="/logo.png" alt="" className="h-20 w-auto" />
                </div>
                <div className="text-center mb-12">
                    <h3 className="text-4xl font-black italic uppercase tracking-tighter text-white">Commit Your Predictions</h3>
                    <p className="text-pink-500 text-sm font-black uppercase tracking-[0.5em] mt-3">Splunk Sports | 2026</p>
                </div>
                {champion ? (
                    <SubmissionForm tournament="ncaa" bracket={bracket} champion={champion} />
                ) : (
                    <div className="bg-neutral-900 p-10 rounded-2xl border-2 border-neutral-800 text-center backdrop-blur-xl">
                        <p className="text-neutral-500 font-black uppercase text-sm tracking-[0.3em]">Bracket Incomplete</p>
                        <p className="text-neutral-700 text-xs mt-4 italic">Complete all match selections to unlock sub-millisecond submission</p>
                    </div>
                )}
            </div>
        </div>
    );
};
