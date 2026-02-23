import type { Submission } from '../types';

const STORAGE_KEY = 'march_madness_submissions';

/** Normalize legacy submissions that may lack tournament. */
function normalizeSubmission(s: Submission): Submission {
    return { ...s, tournament: s.tournament ?? 'ncaa' };
}

export const saveSubmission = (submission: Submission) => {
    const existingCheck = localStorage.getItem(STORAGE_KEY);
    let submissions: Submission[] = [];
    if (existingCheck) {
        try {
            submissions = JSON.parse(existingCheck);
        } catch (e) {
            console.error("Failed to parse submissions", e);
        }
    }
    submissions.push(submission);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
};

export const getSubmissions = (): Submission[] => {
    const existingCheck = localStorage.getItem(STORAGE_KEY);
    if (existingCheck) {
        try {
            const list: Submission[] = JSON.parse(existingCheck);
            return list.map(normalizeSubmission);
        } catch (e) {
            console.error("Failed to parse submissions", e);
            return [];
        }
    }
    return [];
};
