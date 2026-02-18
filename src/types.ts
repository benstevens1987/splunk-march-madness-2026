export interface Team {
    id: string;
    name: string;
    seed: number;
    region?: string;
    logo?: string; // Optional URL for logo
}

export interface Matchup {
    id: string;
    roundId: number;
    team1: Team | null; // null if waiting for previous round winner
    team2: Team | null;
    winner: Team | null;
    nextMatchupId?: string; // ID of the matchup where the winner goes
    nextMatchupSlot?: 'team1' | 'team2'; // Slot in the next matchup
}

export interface Round {
    id: number;
    name: string;
    matchups: Matchup[];
}

export interface Bracket {
    rounds: Round[];
}

export interface Submission {
    id: string;
    name: string;
    email: string;
    timestamp: number;
    winner: Team;
    bracket: Bracket; // Store the full state of the bracket at submission time
}
