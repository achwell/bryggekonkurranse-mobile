import { Pressable, Text, TextInput, View } from "react-native";
import type { CompetitionItem, CompetitionTab, EntryStyle } from "../types";
import { competitionDetailStyles } from "../theme";

import { BeerEntryForm } from "./BeerEntryForm";
import { JudgeReviewForm } from "./JudgeReviewForm";
import { t } from "../i18n";
import { PageSizeDropdown } from "./PageSizeDropdown";

export function CompetitionDetail({ competition, tab, items, styles: beerStyles, name, styleId, abv, ibu, ebc, brewDate, productionDate, sweetness, carbonation, score, feedback, page, totalPages, size, search, direction, onSearchChange, onDirectionChange, onPageChange, onSizeChange, onBack, onNameChange, onStyleSelect, onAbvChange, onIbuChange, onEbcChange, onBrewDateChange, onProductionDateChange, onSweetnessChange, onCarbonationChange, onScoreChange, onFeedbackChange, onSubmitBeer, onSaveReview }: {
    competition: CompetitionItem;
    tab: CompetitionTab;
    items: CompetitionItem[];
    styles: EntryStyle[];
    name: string;
    styleId: string;
    abv: string;
    ibu: string;
    ebc: string;
    brewDate: string;
    productionDate: string;
    sweetness: string;
    carbonation: string;
    score: string;
    feedback: string;
    page: number;
    totalPages: number;
    size: number;
    search: string;
    direction: "asc" | "desc";
    onSearchChange: (value: string) => void;
    onDirectionChange: (value: "asc" | "desc") => void;
    onPageChange: (page: number) => void;
    onSizeChange: (size: number) => void;
    onBack: () => void;
    onNameChange: (value: string) => void;
    onStyleSelect: (value: string) => void;
    onAbvChange: (value: string) => void;
    onIbuChange: (value: string) => void;
    onEbcChange: (value: string) => void;
    onBrewDateChange: (value: string) => void;
    onProductionDateChange: (value: string) => void;
    onSweetnessChange: (value: string) => void;
    onCarbonationChange: (value: string) => void;
    onScoreChange: (value: string) => void;
    onFeedbackChange: (value: string) => void;
    onSubmitBeer: () => void;
    onSaveReview: (item: CompetitionItem) => void;
}) {
    return <View>
        <Pressable onPress={onBack}><Text style={competitionDetailStyles.back}>{t("mobileBackCompetitions")}</Text></Pressable>
        <Text style={competitionDetailStyles.title}>{competition.name ?? competition.title ?? t("competition")}</Text>
        {tab === "Entries" && <BeerEntryForm styles={beerStyles} name={name} styleId={styleId} abv={abv} ibu={ibu} ebc={ebc} brewDate={brewDate} productionDate={productionDate} sweetness={sweetness} carbonation={carbonation} onNameChange={onNameChange} onStyleSelect={onStyleSelect} onAbvChange={onAbvChange} onIbuChange={onIbuChange} onEbcChange={onEbcChange} onBrewDateChange={onBrewDateChange} onProductionDateChange={onProductionDateChange} onSweetnessChange={onSweetnessChange} onCarbonationChange={onCarbonationChange} onSubmit={onSubmitBeer} />}
        {(tab === "Entries" || tab === "Judging" || tab === "Results") && <View style={competitionDetailStyles.controls}>
            <Text style={competitionDetailStyles.label}>{t("searchEntries")}</Text>
            <TextInput accessibilityLabel={t("searchEntries")} value={search} onChangeText={onSearchChange} style={competitionDetailStyles.input} />
            <Text style={competitionDetailStyles.label}>{t("name")}</Text>
            <View style={[competitionDetailStyles.pagination, { justifyContent: "flex-start", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }]}>
                <PageSizeDropdown size={size} onChange={onSizeChange} />
                <Pressable style={competitionDetailStyles.controlButton} onPress={() => onDirectionChange(direction === "asc" ? "desc" : "asc")}>
                    <Text>{direction === "asc" ? "↑" : "↓"}</Text>
                </Pressable>
                <Pressable disabled={page <= 0} style={competitionDetailStyles.controlButton} onPress={() => onPageChange(page - 1)}>
                    <Text>{t("previous")}</Text>
                </Pressable>
                <Text>{t("pageOf", { page: page + 1, total: Math.max(1, totalPages) })}</Text>
                <Pressable disabled={page + 1 >= totalPages} style={competitionDetailStyles.controlButton} onPress={() => onPageChange(page + 1)}>
                    <Text>{t("next")}</Text>
                </Pressable>
            </View>
        </View>}
        {tab === "Judging" && items.map((item, index) => <JudgeReviewForm key={item.assignmentId || item.id || `assignment-${index}`} item={item} score={score} feedback={feedback} onScoreChange={onScoreChange} onFeedbackChange={onFeedbackChange} onSave={() => onSaveReview(item)} />)}
        {(tab === "Entries" || tab === "Results") && items.map((item, index) => <View key={item.entryId || item.id || `item-${index}`} style={competitionDetailStyles.card}>
            <Text style={competitionDetailStyles.name}>{item.name ?? item.entryName ?? item.beerName ?? item.title ?? `#${item.rank ?? index + 1}`}</Text>
            <Text style={competitionDetailStyles.hint}>{item.style?.name ?? item.styleName ?? item.award ?? item.status ?? (item.averageScore !== undefined ? `${item.averageScore} · ${item.reviewCount ?? 0}` : item.points ? `${item.points} poeng` : "")}</Text>
        </View>)}
        {tab === "Results" && !items.length && <Text style={competitionDetailStyles.hint}>{t("resultsHaveNotBeenPublishedYet")}</Text>}
    </View>;
}


