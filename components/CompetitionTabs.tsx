import { Pressable, Text, View } from "react-native";
import { competitionTabStyles } from "../theme";
import { t } from "../i18n";

export const competitionTabs = ["Konkurranser", "Påmelding", "Dømming", "Resultater"] as const;
export type CompetitionTab = typeof competitionTabs[number];
export const tabMessages: Record<CompetitionTab, string> = { Konkurranser: "competitions", Påmelding: "mobileTabEntries", Dømming: "competitionStatusJudging", Resultater: "results" };

export function CompetitionTabs({ active, onSelect }: {active: CompetitionTab; onSelect: (tab: CompetitionTab) => void}) {
    return <View style={competitionTabStyles.tabs}>{competitionTabs.map(tab => <Pressable key={tab} style={[competitionTabStyles.tab, tab === active && competitionTabStyles.selectedTab]} onPress={() => onSelect(tab)}><Text style={[competitionTabStyles.tabText, tab === active && competitionTabStyles.selectedText]}>{t(tabMessages[tab])}</Text></Pressable>)}</View>;
}


