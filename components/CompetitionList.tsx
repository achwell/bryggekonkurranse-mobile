import { Pressable, Text, View } from "react-native";
import type { CompetitionItem } from "../types";
import { competitionListStyles } from "../theme";
import { t } from "../i18n";


export function CompetitionList({ title, competitions, onSelect }: {
    title: string;
    competitions: CompetitionItem[];
    onSelect: (competition: CompetitionItem) => void;
}) {
    return <View>
        <Text style={competitionListStyles.title}>{title}</Text>
        <Text style={competitionListStyles.hint}>{t("mobileChooseCompetition")}</Text>
        {competitions.map((competition, index) => <Pressable key={competition.id || `competition-${index}`} style={competitionListStyles.card} onPress={() => onSelect(competition)}>
            <Text style={competitionListStyles.name}>{competition.name ?? competition.title ?? t("competition")}</Text>
            <Text style={competitionListStyles.hint}>{competition.status ?? t("mobileOpenCompetition")}  ›</Text>
        </Pressable>)}
    </View>;
}


