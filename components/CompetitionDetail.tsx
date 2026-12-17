import { Pressable, Text, View } from "react-native";
import type { CompetitionItem, CompetitionTab, EntryStyle } from "../types";
import { competitionDetailStyles } from "../theme";

import { BeerEntryForm } from "./BeerEntryForm";
import { JudgeReviewForm } from "./JudgeReviewForm";
import { t } from "../i18n";

export function CompetitionDetail({ competition, tab, items, styles: beerStyles, name, styleId, abv, ibu, ebc, brewDate, productionDate, sweetness, carbonation, score, feedback, onBack, onNameChange, onStyleSelect, onAbvChange, onIbuChange, onEbcChange, onBrewDateChange, onProductionDateChange, onSweetnessChange, onCarbonationChange, onScoreChange, onFeedbackChange, onSubmitBeer, onSaveReview }: {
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
        {tab === "Påmelding" && <BeerEntryForm styles={beerStyles} name={name} styleId={styleId} abv={abv} ibu={ibu} ebc={ebc} brewDate={brewDate} productionDate={productionDate} sweetness={sweetness} carbonation={carbonation} onNameChange={onNameChange} onStyleSelect={onStyleSelect} onAbvChange={onAbvChange} onIbuChange={onIbuChange} onEbcChange={onEbcChange} onBrewDateChange={onBrewDateChange} onProductionDateChange={onProductionDateChange} onSweetnessChange={onSweetnessChange} onCarbonationChange={onCarbonationChange} onSubmit={onSubmitBeer} />}
        {tab === "Dømming" && items.map((item, index) => <JudgeReviewForm key={item.assignmentId || item.id || `assignment-${index}`} item={item} score={score} feedback={feedback} onScoreChange={onScoreChange} onFeedbackChange={onFeedbackChange} onSave={() => onSaveReview(item)} />)}
        {(tab === "Påmelding" || tab === "Resultater") && items.map((item, index) => <View key={item.id || `item-${index}`} style={competitionDetailStyles.card}>
            <Text style={competitionDetailStyles.name}>{item.name ?? item.entryName ?? item.beerName ?? item.title ?? `#${item.rank ?? index + 1}`}</Text>
            <Text style={competitionDetailStyles.hint}>{item.styleName ?? item.award ?? item.status ?? (item.points ? `${item.points} poeng` : "")}</Text>
        </View>)}
        {tab === "Resultater" && !items.length && <Text style={competitionDetailStyles.hint}>{t("resultsHaveNotBeenPublishedYet")}</Text>}
    </View>;
}


