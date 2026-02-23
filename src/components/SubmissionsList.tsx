import React, { useEffect, useState } from 'react';
import type { Submission } from '../types';
import { getSubmissions } from '../services/storage';

export const SubmissionsList: React.FC = () => {
    const [submissions, setSubmissions] = useState<Submission[]>([]);

    useEffect(() => {
        setSubmissions(getSubmissions());
    }, []);

    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 bg-neutral-900 text-neutral-100 min-h-screen">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-black italic uppercase italic tracking-tighter text-white">
                    Historical <span className="text-pink-600">Predictions</span>
                </h2>
                <p className="mt-2 text-neutral-400 font-bold uppercase tracking-widest text-xs">Archived Splunk March Madness Brackets</p>
            </div>

            {submissions.length === 0 ? (
                <div className="text-center py-20 bg-black rounded-xl border border-neutral-800 shadow-2xl">
                    <p className="text-neutral-500 font-black uppercase text-sm tracking-widest">No predictions found yet</p>
                    <p className="text-neutral-700 text-xs mt-2 italic whitespace-pre-line">The database is currently empty.
                        Be the first to commit a bracket.</p>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2">
                    {submissions.map((submission, index) => (
                        <div key={index} className="bg-black rounded-xl border-l-4 border-pink-600 p-6 shadow-2xl hover:border-l-8 transition-all group overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <img src="https://www.splunk.com/content/dam/splunk-blogs/images/2022/01/splunk-logo-white.png" alt="" className="h-4 w-auto" />
                            </div>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-black text-white italic truncate">{submission.name}</h3>
                                    <span className={`text-[10px] font-black uppercase tracking-widest mt-1 inline-block px-2 py-0.5 rounded ${(submission.tournament ?? 'ncaa') === 'worldcup' ? 'bg-sky-900/60 text-sky-300' : 'bg-pink-900/40 text-pink-300'}`}>
                                        {(submission.tournament ?? 'ncaa') === 'worldcup' ? 'World Cup' : 'NCAA'}
                                    </span>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] font-black text-neutral-600 bg-neutral-800 px-2 py-1 rounded uppercase tracking-[0.2em]">
                                        {new Date(submission.timestamp).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-neutral-800 flex items-center justify-between">
                                <div>
                                    <span className="text-[10px] font-black text-pink-500 uppercase tracking-widest block mb-1">Predicted Champion</span>
                                    <span className="text-lg font-black text-white italic tracking-tighter uppercase">{submission.winner.name}</span>
                                </div>
                                <div className="bg-neutral-900 p-2 rounded-lg border border-neutral-800">
                                    <span className="text-[10px] font-black text-neutral-500 uppercase tracking-tighter">Seed {submission.winner.seed}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
