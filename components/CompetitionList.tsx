import { Pressable, Text, TextInput, View } from "react-native";
import type { CompetitionItem } from "../types";
import { competitionListStyles } from "../theme";
import { t } from "../i18n";
import { PageSizeDropdown } from "./PageSizeDropdown";


export function CompetitionList({ title, competitions, page, totalPages, size, search, direction, onSearchChange, onDirectionChange, onPageChange, onSizeChange, onSelect }: {
    title: string;
    competitions: CompetitionItem[];
    page: number;
    totalPages: number;
    size: number;
    search: string;
    direction: "asc" | "desc";
    onSearchChange: (value: string) => void;
    onDirectionChange: (value: "asc" | "desc") => void;
    onPageChange: (page: number) => void;
    onSizeChange: (size: number) => void;
    onSelect: (competition: CompetitionItem) => void;
}) {
    return <View>
        <Text style={competitionListStyles.title}>{title}</Text>
        <Text style={competitionListStyles.hint}>{t("mobileChooseCompetition")}</Text>
        <Text style={competitionListStyles.label}>{t("competition")}</Text>
        <TextInput accessibilityLabel={t("competition")} value={search} onChangeText={onSearchChange} style={competitionListStyles.input} />
        <View style={[competitionListStyles.pagination, { justifyContent: "flex-start", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }]}>
            <PageSizeDropdown size={size} onChange={onSizeChange} />
            <Pressable style={competitionListStyles.controlButton} onPress={() => onDirectionChange(direction === "asc" ? "desc" : "asc")}><Text>{direction === "asc" ? "↑" : "↓"}</Text></Pressable>
            <Pressable disabled={page <= 0} style={competitionListStyles.controlButton} onPress={() => onPageChange(page - 1)}><Text>{t("previous")}</Text></Pressable>
            <Text>{t("pageOf", { page: page + 1, total: Math.max(1, totalPages) })}</Text>
            <Pressable disabled={page + 1 >= totalPages} style={competitionListStyles.controlButton} onPress={() => onPageChange(page + 1)}><Text>{t("next")}</Text></Pressable>
        </View>
        {competitions.map((competition, index) => <Pressable key={competition.id || `competition-${index}`} style={competitionListStyles.card} onPress={() => onSelect(competition)}>
            <Text style={competitionListStyles.name}>{competition.name ?? competition.title ?? t("competition")}</Text>
            <Text style={competitionListStyles.hint}>{competition.status ?? t("mobileOpenCompetition")}  ›</Text>
        </Pressable>)}
    </View>;
}


