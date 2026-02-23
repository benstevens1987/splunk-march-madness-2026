import React, { useState } from 'react';
import type { Bracket, Team, Submission, TournamentKind, GroupStanding } from '../types';
import { saveSubmission } from '../services/storage';
import { sendSubmissionToSplunk, isHecConfigured } from '../services/splunkHec';
import { isGroupStandingComplete } from '../data/worldCup';

interface SubmissionFormProps {
    tournament?: TournamentKind;
    bracket: Bracket;
    champion: Team;
    groupStandings?: GroupStanding[];
}

export const SubmissionForm: React.FC<SubmissionFormProps> = ({ tournament = 'ncaa', bracket, champion, groupStandings }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [hecError, setHecError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name || !email) return;

        const completeStandings = groupStandings?.filter(isGroupStandingComplete) ?? [];
        const submission: Submission = {
            id: crypto.randomUUID(),
            tournament,
            name,
            email,
            timestamp: Date.now(),
            winner: champion,
            bracket,
            ...(completeStandings.length > 0 ? { groupStandings: completeStandings } : {}),
        };

        saveSubmission(submission);

        if (isHecConfigured()) {
            setSubmitting(true);
            setHecError(null);
            const result = await sendSubmissionToSplunk(submission);
            setSubmitting(false);
            if (!result.ok) {
                setHecError(result.error ?? 'Failed to send to Splunk');
            }
        }

        setSubmitted(true);
    };

    if (submitting) {
        return (
            <div className="bg-blue-100 border border-blue-400 text-blue-800 px-4 py-3 rounded relative text-center">
                <strong className="font-bold">Submitting…</strong>
                <span className="block sm:inline"> Sending bracket to Splunk…</span>
            </div>
        );
    }

    if (submitted) {
        return (
            <div className="space-y-3">
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative text-center">
                    <strong className="font-bold">Success!</strong>
                    <span className="block sm:inline"> Your bracket has been submitted.</span>
                </div>
                {hecError && (
                    <div className="bg-amber-100 border border-amber-400 text-amber-800 px-4 py-3 rounded text-center text-sm">
                        <strong className="font-bold">Saved locally.</strong>
                        <span className="block sm:inline"> Could not send to Splunk: {hecError}</span>
                    </div>
                )}
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="name" className="block text-sm font-bold text-blue-100 uppercase tracking-tight">Name</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="mt-1 block w-full rounded-md border-blue-700 bg-blue-800 text-white shadow-sm focus:border-white focus:ring-white sm:text-sm p-3 border outline-none placeholder-blue-400"
                    placeholder="Enter your full name"
                    required
                />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-bold text-blue-100 uppercase tracking-tight">Email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="mt-1 block w-full rounded-md border-blue-700 bg-blue-800 text-white shadow-sm focus:border-white focus:ring-white sm:text-sm p-3 border outline-none placeholder-blue-400"
                    placeholder="name@example.com"
                    required
                />
            </div>
            <div className="pt-4">
                <div className="flex items-center justify-between bg-blue-800 p-4 rounded-lg border border-blue-700 mb-4">
                    <span className="text-xs font-bold text-blue-300 uppercase">Your Champion</span>
                    <span className="text-lg font-black text-white italic">{champion.name}</span>
                </div>
                <button
                    type="submit"
                    className="w-full flex justify-center py-4 px-4 border border-transparent rounded-lg shadow-lg text-sm font-black uppercase tracking-widest text-blue-900 bg-white hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-all transform hover:scale-[1.02]"
                >
                    Submit Bracket
                </button>
            </div>
        </form>
    );
};
