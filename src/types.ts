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

/** Group stage standing: 1st through 4th place in a single group (e.g. World Cup group A). All optional until user picks. */
export interface GroupStanding {
    groupId: string;
    first?: Team;
    second?: Team;
    third?: Team;
    fourth?: Team;
}

export type TournamentKind = 'ncaa' | 'worldcup';

export interface Submission {
    id: string;
    tournament: TournamentKind;
    name: string;
    email: string;
    timestamp: number;
    winner: Team;
    bracket: Bracket;
    /** Only for tournament === 'worldcup': group stage predictions (1st–4th per group). */
    groupStandings?: GroupStanding[];
}
