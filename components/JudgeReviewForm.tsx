import { Pressable, Text, TextInput, View } from "react-native";
import type { CompetitionItem } from "../types";
import { fieldStyles, judgeReviewStyles } from "../theme";
import { t } from "../i18n";

export function JudgeReviewForm({ item, score, feedback, onScoreChange, onFeedbackChange, onSave }: {
    item: CompetitionItem;
    score: string;
    feedback: string;
    onScoreChange: (value: string) => void;
    onFeedbackChange: (value: string) => void;
    onSave: () => void;
}) {
    return <View style={fieldStyles.card}>
        <Text style={judgeReviewStyles.name}>{item.entryName ?? item.beerName ?? item.name ?? t("mobileJudgeAssignment")}</Text>
        <Text style={judgeReviewStyles.hint}>{item.styleName ?? item.status ?? ""}</Text>
        <Text style={fieldStyles.label}>{t("mobileScore")}</Text>
        <TextInput style={fieldStyles.input} value={score} onChangeText={onScoreChange} keyboardType="decimal-pad" />
        <Text style={fieldStyles.label}>{t("feedback")}</Text>
        <TextInput style={fieldStyles.multiline} value={feedback} onChangeText={onFeedbackChange} multiline />
        <Pressable style={fieldStyles.button} onPress={onSave}><Text style={fieldStyles.buttonText}>{t("mobileSaveReview")}</Text></Pressable>
    </View>;
}


