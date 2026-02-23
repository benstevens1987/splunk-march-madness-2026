import type { Bracket, Team, GroupStanding, Matchup, Round } from '../types';

/** Create a team for World Cup (seed = position in group 1–4, region = group letter). */
const team = (id: string, name: string, seed: number, groupId: string): Team => ({
    id,
    name,
    seed,
    region: groupId,
});

/**
 * Official 2026 FIFA World Cup (Canada/Mexico/USA) group stage draw.
 * Source: https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/standings
 * Draw: https://www.sportingnews.com/ca/soccer/news/world-cup-live-draw-2026-groups-teams-schedule/6c0a25129ef77437ee571f70
 * Play-off slots (TBD March 2026) shown as UEFA PO / FIFA PO.
 */
const GROUP_A = [team('wc_a1', 'Mexico', 1, 'A'), team('wc_a2', 'South Africa', 2, 'A'), team('wc_a3', 'South Korea', 3, 'A'), team('wc_a4', 'UEFA PO A', 4, 'A')];
const GROUP_B = [team('wc_b1', 'Canada', 1, 'B'), team('wc_b2', 'UEFA PO B', 2, 'B'), team('wc_b3', 'Qatar', 3, 'B'), team('wc_b4', 'Switzerland', 4, 'B')];
const GROUP_C = [team('wc_c1', 'Brazil', 1, 'C'), team('wc_c2', 'Morocco', 2, 'C'), team('wc_c3', 'Haiti', 3, 'C'), team('wc_c4', 'Scotland', 4, 'C')];
const GROUP_D = [team('wc_d1', 'United States', 1, 'D'), team('wc_d2', 'Paraguay', 2, 'D'), team('wc_d3', 'Australia', 3, 'D'), team('wc_d4', 'UEFA PO D', 4, 'D')];
const GROUP_E = [team('wc_e1', 'Germany', 1, 'E'), team('wc_e2', 'Curacao', 2, 'E'), team('wc_e3', 'Ivory Coast', 3, 'E'), team('wc_e4', 'Ecuador', 4, 'E')];
const GROUP_F = [team('wc_f1', 'Netherlands', 1, 'F'), team('wc_f2', 'Japan', 2, 'F'), team('wc_f3', 'UEFA PO F', 3, 'F'), team('wc_f4', 'Tunisia', 4, 'F')];
const GROUP_G = [team('wc_g1', 'Belgium', 1, 'G'), team('wc_g2', 'Egypt', 2, 'G'), team('wc_g3', 'Iran', 3, 'G'), team('wc_g4', 'New Zealand', 4, 'G')];
const GROUP_H = [team('wc_h1', 'Spain', 1, 'H'), team('wc_h2', 'Cape Verde', 2, 'H'), team('wc_h3', 'Saudi Arabia', 3, 'H'), team('wc_h4', 'Uruguay', 4, 'H')];
const GROUP_I = [team('wc_i1', 'France', 1, 'I'), team('wc_i2', 'Senegal', 2, 'I'), team('wc_i3', 'FIFA PO I', 3, 'I'), team('wc_i4', 'Norway', 4, 'I')];
const GROUP_J = [team('wc_j1', 'Argentina', 1, 'J'), team('wc_j2', 'Algeria', 2, 'J'), team('wc_j3', 'Austria', 3, 'J'), team('wc_j4', 'Jordan', 4, 'J')];
const GROUP_K = [team('wc_k1', 'Portugal', 1, 'K'), team('wc_k2', 'FIFA PO K', 2, 'K'), team('wc_k3', 'Uzbekistan', 3, 'K'), team('wc_k4', 'Colombia', 4, 'K')];
const GROUP_L = [team('wc_l1', 'England', 1, 'L'), team('wc_l2', 'Croatia', 2, 'L'), team('wc_l3', 'Ghana', 3, 'L'), team('wc_l4', 'Panama', 4, 'L')];

export const WORLD_CUP_GROUPS: Record<string, Team[]> = {
    A: GROUP_A,
    B: GROUP_B,
    C: GROUP_C,
    D: GROUP_D,
    E: GROUP_E,
    F: GROUP_F,
    G: GROUP_G,
    H: GROUP_H,
    I: GROUP_I,
    J: GROUP_J,
    K: GROUP_K,
    L: GROUP_L,
};

export const GROUP_IDS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'] as const;

/** True when all four places (1st–4th) are set for this group. */
export function isGroupStandingComplete(s: GroupStanding): boolean {
    return Boolean(s.first && s.second && s.third && s.fourth);
}

/**
 * R32 pairing: 12 group winners + 12 runners-up + 8 third-place (from groups A–H) = 32 teams.
 * 1v2 pairs: A–B, C–D, E–F, G–H, I–J, K–L. Third-place: 3A vs 3B, 3C vs 3D, 3E vs 3F, 3G vs 3H.
 * Returns [] if any group has missing 1st/2nd/3rd/4th picks.
 */
function getR32Matchups(standings: GroupStanding[]): Matchup[] {
    const byGroup = Object.fromEntries(standings.map(s => [s.groupId, s]));
    const g = (id: string) => byGroup[id];
    const allComplete =
        GROUP_IDS.every(id => g(id) && isGroupStandingComplete(g(id)!));
    if (!allComplete) return [];

    const A = g('A')!, B = g('B')!, C = g('C')!, D = g('D')!, E = g('E')!, F = g('F')!, G = g('G')!, H = g('H')!, I = g('I')!, J = g('J')!, K = g('K')!, L = g('L')!;
    return [
        { id: 'r1_1', roundId: 1, team1: A.first!, team2: B.second!, winner: null, nextMatchupId: 'r2_1', nextMatchupSlot: 'team1' },
        { id: 'r1_2', roundId: 1, team1: B.first!, team2: A.second!, winner: null, nextMatchupId: 'r2_1', nextMatchupSlot: 'team2' },
        { id: 'r1_3', roundId: 1, team1: C.first!, team2: D.second!, winner: null, nextMatchupId: 'r2_2', nextMatchupSlot: 'team1' },
        { id: 'r1_4', roundId: 1, team1: D.first!, team2: C.second!, winner: null, nextMatchupId: 'r2_2', nextMatchupSlot: 'team2' },
        { id: 'r1_5', roundId: 1, team1: E.first!, team2: F.second!, winner: null, nextMatchupId: 'r2_3', nextMatchupSlot: 'team1' },
        { id: 'r1_6', roundId: 1, team1: F.first!, team2: E.second!, winner: null, nextMatchupId: 'r2_3', nextMatchupSlot: 'team2' },
        { id: 'r1_7', roundId: 1, team1: G.first!, team2: H.second!, winner: null, nextMatchupId: 'r2_4', nextMatchupSlot: 'team1' },
        { id: 'r1_8', roundId: 1, team1: H.first!, team2: G.second!, winner: null, nextMatchupId: 'r2_4', nextMatchupSlot: 'team2' },
        { id: 'r1_9', roundId: 1, team1: I.first!, team2: J.second!, winner: null, nextMatchupId: 'r2_5', nextMatchupSlot: 'team1' },
        { id: 'r1_10', roundId: 1, team1: J.first!, team2: I.second!, winner: null, nextMatchupId: 'r2_5', nextMatchupSlot: 'team2' },
        { id: 'r1_11', roundId: 1, team1: K.first!, team2: L.second!, winner: null, nextMatchupId: 'r2_6', nextMatchupSlot: 'team1' },
        { id: 'r1_12', roundId: 1, team1: L.first!, team2: K.second!, winner: null, nextMatchupId: 'r2_6', nextMatchupSlot: 'team2' },
        { id: 'r1_13', roundId: 1, team1: A.third!, team2: B.third!, winner: null, nextMatchupId: 'r2_7', nextMatchupSlot: 'team1' },
        { id: 'r1_14', roundId: 1, team1: C.third!, team2: D.third!, winner: null, nextMatchupId: 'r2_7', nextMatchupSlot: 'team2' },
        { id: 'r1_15', roundId: 1, team1: E.third!, team2: F.third!, winner: null, nextMatchupId: 'r2_8', nextMatchupSlot: 'team1' },
        { id: 'r1_16', roundId: 1, team1: G.third!, team2: H.third!, winner: null, nextMatchupId: 'r2_8', nextMatchupSlot: 'team2' },
    ];
}

/** Build knockout bracket (R32 → R16 → QF → SF → Final) from group standings. 32 teams. */
export function buildWorldCupBracketFromGroupStandings(standings: GroupStanding[]): Bracket {
    const r1Matchups = getR32Matchups(standings);
    const rounds: Round[] = [
        { id: 1, name: 'Round of 32', matchups: r1Matchups },
        {
            id: 2,
            name: 'Round of 16',
            matchups: [
                { id: 'r2_1', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_1', nextMatchupSlot: 'team1' },
                { id: 'r2_2', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_1', nextMatchupSlot: 'team2' },
                { id: 'r2_3', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_2', nextMatchupSlot: 'team1' },
                { id: 'r2_4', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_2', nextMatchupSlot: 'team2' },
                { id: 'r2_5', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_3', nextMatchupSlot: 'team1' },
                { id: 'r2_6', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_3', nextMatchupSlot: 'team2' },
                { id: 'r2_7', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_4', nextMatchupSlot: 'team1' },
                { id: 'r2_8', roundId: 2, team1: null, team2: null, winner: null, nextMatchupId: 'r3_4', nextMatchupSlot: 'team2' },
            ],
        },
        {
            id: 3,
            name: 'Quarter-finals',
            matchups: [
                { id: 'r3_1', roundId: 3, team1: null, team2: null, winner: null, nextMatchupId: 'r4_1', nextMatchupSlot: 'team1' },
                { id: 'r3_2', roundId: 3, team1: null, team2: null, winner: null, nextMatchupId: 'r4_1', nextMatchupSlot: 'team2' },
                { id: 'r3_3', roundId: 3, team1: null, team2: null, winner: null, nextMatchupId: 'r4_2', nextMatchupSlot: 'team1' },
                { id: 'r3_4', roundId: 3, team1: null, team2: null, winner: null, nextMatchupId: 'r4_2', nextMatchupSlot: 'team2' },
            ],
        },
        {
            id: 4,
            name: 'Semi-finals',
            matchups: [
                { id: 'r4_1', roundId: 4, team1: null, team2: null, winner: null, nextMatchupId: 'r5_final', nextMatchupSlot: 'team1' },
                { id: 'r4_2', roundId: 4, team1: null, team2: null, winner: null, nextMatchupId: 'r5_final', nextMatchupSlot: 'team2' },
            ],
        },
        {
            id: 5,
            name: 'Final',
            matchups: [{ id: 'r5_final', roundId: 5, team1: null, team2: null, winner: null }],
        },
    ];
    return { rounds };
}

/** Empty group standings: no positions pre-filled; user picks 1st–4th from each group's team list. */
export function getDefaultGroupStandings(): GroupStanding[] {
    return GROUP_IDS.map(groupId => ({
        groupId,
    }));
}
