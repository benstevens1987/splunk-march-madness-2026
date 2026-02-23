import React from 'react';
import type { Team, GroupStanding } from '../types';
import { WORLD_CUP_GROUPS, GROUP_IDS } from '../data/worldCup';
import clsx from 'clsx';
const PLACES = ['first', 'second', 'third', 'fourth'] as const;
const PLACE_LABELS: Record<string, string> = { first: '1st', second: '2nd', third: '3rd', fourth: '4th' };

interface GroupStagePickerProps {
    standings: GroupStanding[];
    onChange: (standings: GroupStanding[]) => void;
}

export const GroupStagePicker: React.FC<GroupStagePickerProps> = ({ standings, onChange }) => {
    const setGroupPlace = (groupId: string, place: 'first' | 'second' | 'third' | 'fourth', team: Team | undefined) => {
        const next = standings.map(s => {
            if (s.groupId !== groupId) return s;
            const updated = { ...s };
            if (team === undefined) {
                delete (updated as Record<string, unknown>)[place];
            } else {
                updated[place] = team;
            }
            return updated;
        });
        onChange(next);
    };

    /** Teams that can be chosen for this position: all 4 in the group minus those already used in other positions (plus current if set). */
    const getAvailableForPlace = (groupId: string, standing: GroupStanding, place: 'first' | 'second' | 'third' | 'fourth'): Team[] => {
        const groups = WORLD_CUP_GROUPS[groupId];
        const otherPlaces = PLACES.filter(p => p !== place);
        const usedIds = otherPlaces
            .map(p => standing[p]?.id)
            .filter((id): id is string => Boolean(id));
        return groups.filter(t => !usedIds.includes(t.id) || standing[place]?.id === t.id);
    };

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-black uppercase tracking-tight text-white">Group stage — pick 1st, 2nd, 3rd, 4th</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {GROUP_IDS.map(groupId => {
                    const standing = standings.find(s => s.groupId === groupId)!;
                    return (
                        <div
                            key={groupId}
                            className={clsx(
                                'rounded-xl border-2 border-neutral-800 bg-black/60 p-4',
                                'focus-within:border-pink-600 transition-colors'
                            )}
                        >
                            <h4 className="text-sm font-black text-pink-500 uppercase tracking-widest mb-3 border-b border-neutral-800 pb-2">
                                Group {groupId}
                            </h4>
                            <div className="space-y-2">
                                {PLACES.map(place => {
                                    const available = getAvailableForPlace(groupId, standing, place);
                                    const value = standing[place]?.id ?? '';
                                    return (
                                        <div key={place} className="flex items-center gap-2">
                                            <span className="text-[10px] font-bold text-neutral-500 w-7 uppercase">{PLACE_LABELS[place]}</span>
                                            <select
                                                value={value}
                                                onChange={e => {
                                                    const id = e.target.value;
                                                    const team = id ? WORLD_CUP_GROUPS[groupId].find(t => t.id === id) : undefined;
                                                    setGroupPlace(groupId, place, team ?? undefined);
                                                }}
                                                className="flex-1 rounded border border-neutral-700 bg-neutral-900 text-white text-xs font-bold py-1.5 px-2 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none"
                                            >
                                                <option value="">—</option>
                                                {available.map(t => (
                                                    <option key={t.id} value={t.id}>{t.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
