import type { Bracket, Team } from './types';

const createTeam = (id: string, name: string, seed: number, region: string): Team => ({
    id,
    name,
    seed,
    region,
});

const teams: Team[] = [
    // South Region (Top Left)
    createTeam('s1', 'Houston', 1, 'South'), createTeam('s16', 'Longwood', 16, 'South'),
    createTeam('s8', 'Nebraska', 8, 'South'), createTeam('s9', 'Texas A&M', 9, 'South'),
    createTeam('s5', 'Wisconsin', 5, 'South'), createTeam('s12', 'James Madison', 12, 'South'),
    createTeam('s4', 'Duke', 4, 'South'), createTeam('s13', 'Vermont', 13, 'South'),

    // East Region (Bottom Left)
    createTeam('e1', 'UConn', 1, 'East'), createTeam('e16', 'Stetson', 16, 'East'),
    createTeam('e8', 'FAU', 8, 'East'), createTeam('e9', 'Northwestern', 9, 'East'),
    createTeam('e5', 'Auburn', 5, 'East'), createTeam('e12', 'UAB', 12, 'East'),
    createTeam('e4', 'Iowa State', 4, 'East'), createTeam('e13', 'Yale', 13, 'East'),

    // Midwest Region (Top Right)
    createTeam('m1', 'Purdue', 1, 'Midwest'), createTeam('m16', 'Montana St', 16, 'Midwest'),
    createTeam('m8', 'Utah State', 8, 'Midwest'), createTeam('m9', 'TCU', 9, 'Midwest'),
    createTeam('m5', 'Saint Mary\'s', 5, 'Midwest'), createTeam('m12', 'Grand Canyon', 12, 'Midwest'),
    createTeam('m4', 'Alabama', 4, 'Midwest'), createTeam('m13', 'Colgate', 13, 'Midwest'),

    // West Region (Bottom Right)
    createTeam('w1', 'Kansas', 1, 'West'), createTeam('w16', 'Howard', 16, 'West'),
    createTeam('w8', 'Creighton', 8, 'West'), createTeam('w9', 'San Diego St', 9, 'West'),
    createTeam('w5', 'Gonzaga', 5, 'West'), createTeam('w12', 'McNeese', 12, 'West'),
    createTeam('w4', 'Arizona', 4, 'West'), createTeam('w13', 'Charleston', 13, 'West'),
];

export const initialBracket: Bracket = {
    rounds: [
        {
            id: 1, name: 'Round of 32',
            matchups: [
                // South (Left Top)
                { id: 'r1_s1', roundId: 1, team1: teams[0], team2: teams[1], winner: null, nextMatchupId: 'r2_s1', nextMatchupSlot: 'team1' },
                { id: 'r1_s2', roundId: 1, team1: teams[2], team2: teams[3], winner: null, nextMatchupId: 'r2_s1', nextMatchupSlot: 'team2' },
                { id: 'r1_s3', roundId: 1, team1: teams[4], team2: teams[5], winner: null, nextMatchupId: 'r2_s2', nextMatchupSlot: 'team1' },
                { id: 'r1_s4', roundId: 1, team1: teams[6], team2: teams[7], winner: null, nextMatchupId: 'r2_s2', nextMatchupSlot: 'team2' },
                // East (Left Bottom)
                { id: 'r1_e1', roundId: 1, team1: teams[8], team2: teams[9], winner: null, nextMatchupId: 'r2_e1', nextMatchupSlot: 'team1' },
                { id: 'r1_e2', roundId: 1, team1: teams[10], team2: teams[11], winner: null, nextMatchupId: 'r2_e1', nextMatchupSlot: 'team2' },
                { id: 'r1_e3', roundId: 1, team1: teams[12], team2: teams[13], winner: null, nextMatchupId: 'r2_e2', nextMatchupSlot: 'team1' },
                { id: 'r1_e4', roundId: 1, team1: teams[14], team2: teams[15], winner: null, nextMatchupId: 'r2_e2', nextMatchupSlot: 'team2' },
                // Midwest (Right Top)
                { id: 'r1_m1', roundId: 1, team1: teams[16], team2: teams[17], winner: null, nextMatchupId: 'r2_m1', nextMatchupSlot: 'team1' },
                { id: 'r1_m2', roundId: 1, team1: teams[18], team2: teams[19], winner: null, nextMatchupId: 'r2_m1', nextMatchupSlot: 'team2' },
                { id: 'r1_m3', roundId: 1, team1: teams[20], team2: teams[21], winner: null, nextMatchupId: 'r2_m2', nextMatchupSlot: 'team1' },
                { id: 'r1_m4', roundId: 1, team1: teams[22], team2: teams[23], winner: null, nextMatchupId: 'r2_m2', nextMatchupSlot: 'team2' },
                // West (Right Bottom)
                { id: 'r1_w1', roundId: 1, team1: teams[24], team2: teams[25], winner: null, nextMatchupId: 'r2_w1', nextMatchupSlot: 'team1' },
                { id: 'r1_w2', roundId: 1, team1: teams[26], team2: teams[27], winner: null, nextMatchupId: 'r2_w1', nextMatchupSlot: 'team2' },
                { id: 'r1_w3', roundId: 1, team1: teams[28], team2: teams[29], winner: null, nextMatchupId: 'r2_w2', nextMatchupSlot: 'team1' },
                { id: 'r1_w4', roundId: 1, team1: teams[30], team2: teams[31], winner: null, nextMatchupId: 'r2_w2', nextMatchupSlot: 'team2' },
            ]
        },
        {
            id: 2, name: 'Sweet 16',
            matchups: [
                { id: 'r2_s1', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_s1', nextMatchupSlot: 'team1' },
                { id: 'r2_s2', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_s1', nextMatchupSlot: 'team2' },
                { id: 'r2_e1', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_e1', nextMatchupSlot: 'team1' },
                { id: 'r2_e2', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_e1', nextMatchupSlot: 'team2' },
                { id: 'r2_m1', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_m1', nextMatchupSlot: 'team1' },
                { id: 'r2_m2', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_m1', nextMatchupSlot: 'team2' },
                { id: 'r2_w1', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_w1', nextMatchupSlot: 'team1' },
                { id: 'r2_w2', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_w1', nextMatchupSlot: 'team2' },
            ]
        },
        {
            id: 3, name: 'Elite 8',
            matchups: [
                { id: 'r3_s1', roundId: 3, team1: null, team2: null, winner: null, nextMatchupId: 'r4_semi1', nextMatchupSlot: 'team1' },
                { id: 'r3_e1', roundId: 3, team1: null, team2: null, winner: null, nextMatchupId: 'r4_semi1', nextMatchupSlot: 'team2' },
                { id: 'r3_m1', roundId: 3, team1: null, team2: null, winner: null, nextMatchupId: 'r4_semi2', nextMatchupSlot: 'team1' },
                { id: 'r3_w1', roundId: 3, team1: null, team2: null, winner: null, nextMatchupId: 'r4_semi2', nextMatchupSlot: 'team2' },
            ]
        },
        {
            id: 4, name: 'Final 4',
            matchups: [
                { id: 'r4_semi1', roundId: 4, team1: null, team2: null, winner: null, nextMatchupId: 'r5_final', nextMatchupSlot: 'team1' },
                { id: 'r4_semi2', roundId: 4, team1: null, team2: null, winner: null, nextMatchupId: 'r5_final', nextMatchupSlot: 'team2' },
            ]
        },
        {
            id: 5, name: 'Championship',
            matchups: [
                { id: 'r5_final', roundId: 5, team1: null, team2: null, winner: null },
            ]
        }
    ]
};
