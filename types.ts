export type CompetitionItem = {
    id: string;
    entryId?: string;
    name?: string;
    title?: string;
    status?: string;
    styleName?: string;
    entryName?: string;
    beerName?: string;
    assignmentId?: string;
    score?: number;
    points?: number;
    rank?: number;
    averageScore?: number;
    reviewCount?: number;
    style?: { name?: string };
    award?: string;
};

export type EntryStyle = {
    styleId: string;
    code: string;
    name: string;
    categoryNumber: number;
    categoryName: string;
    beverageType: "BEER" | "MEAD" | "CIDER";
    abvMin?: number | null;
    abvMax?: number | null;
    ibuMin?: number | null;
    ibuMax?: number | null;
    ebcMin?: number | null;
    ebcMax?: number | null;
};

export type CompetitionTab = "Competitions" | "Entries" | "Judging" | "Results";
