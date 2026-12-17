import { Pressable, Text, TextInput, View } from "react-native";
import type { EntryStyle } from "../types";
import { fieldStyles } from "../theme";
import { formatStyleRange, t } from "../i18n";

export function BeerEntryForm({ styles, name, styleId, abv, ibu, ebc, brewDate, productionDate, sweetness, carbonation, onNameChange, onStyleSelect, onAbvChange, onIbuChange, onEbcChange, onBrewDateChange, onProductionDateChange, onSweetnessChange, onCarbonationChange, onSubmit }: {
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
    onNameChange: (value: string) => void;
    onStyleSelect: (value: string) => void;
    onAbvChange: (value: string) => void;
    onIbuChange: (value: string) => void;
    onEbcChange: (value: string) => void;
    onBrewDateChange: (value: string) => void;
    onProductionDateChange: (value: string) => void;
    onSweetnessChange: (value: string) => void;
    onCarbonationChange: (value: string) => void;
    onSubmit: () => void;
}) {
    const selectedStyle = styles.find(style => style.styleId === styleId);
    return <View style={fieldStyles.card}>
        <Text style={fieldStyles.label}>{t("mobileBeerEntryName")}</Text>
        <TextInput style={fieldStyles.input} value={name} onChangeText={onNameChange} placeholder={t("mobileBeerEntryName")} />
        <Text style={fieldStyles.label}>{t("mobileBeerStyle")}</Text>
        {styles.map((style, index) => <Pressable key={style.styleId || `style-${index}`} onPress={() => onStyleSelect(style.styleId)} style={[fieldStyles.option, styleId === style.styleId && fieldStyles.optionSelected]}>
            <Text>{style.code} · {style.name} ({style.categoryNumber}. {style.categoryName})</Text>
        </Pressable>)}
        {selectedStyle?.beverageType === "BEER" && <>
            <NumberField label={t("abvVol")} value={abv} onChange={onAbvChange} range={formatStyleRange(selectedStyle.abvMin, selectedStyle.abvMax, "%")} />
            <NumberField label={t("bitternessIbu")} value={ibu} onChange={onIbuChange} range={formatStyleRange(selectedStyle.ibuMin, selectedStyle.ibuMax)} />
            <NumberField label={t("colorEbc")} value={ebc} onChange={onEbcChange} range={formatStyleRange(selectedStyle.ebcMin, selectedStyle.ebcMax)} />
            <Text style={fieldStyles.label}>{t("brewDate")} ({t("mobileDatePlaceholder")})</Text>
            <TextInput style={fieldStyles.input} value={brewDate} onChangeText={onBrewDateChange} placeholder={t("mobileDatePlaceholder")} />
        </>}
        {(selectedStyle?.beverageType === "MEAD" || selectedStyle?.beverageType === "CIDER") && <>
            <NumberField label={t("abvVol")} value={abv} onChange={onAbvChange} range={formatStyleRange(selectedStyle.abvMin, selectedStyle.abvMax, "%")} />
            <Text style={fieldStyles.label}>{t("productionDate")} ({t("mobileDatePlaceholder")})</Text>
            <TextInput style={fieldStyles.input} value={productionDate} onChangeText={onProductionDateChange} placeholder={t("mobileDatePlaceholder")} />
            <Text style={fieldStyles.label}>{t("sweetness")}</Text>
            <ChoiceField values={["DRY", "SEMI_DRY", "MEDIUM", "SEMI_SWEET", "SWEET"]} selected={sweetness} onSelect={onSweetnessChange} />
            <Text style={fieldStyles.label}>{t("carbonation")}</Text>
            <ChoiceField values={["STILL", "PETILLANT", "SPARKLING"]} selected={carbonation} onSelect={onCarbonationChange} />
        </>}
        <Pressable style={[fieldStyles.button, !selectedStyle && fieldStyles.disabledButton]} disabled={!selectedStyle} onPress={onSubmit}><Text style={fieldStyles.buttonText}>{t("mobileSubmitEntry")}</Text></Pressable>
    </View>;
}

function NumberField({ label, value, onChange, range }: {label: string; value: string; onChange: (value: string) => void; range: string}) {
    return <><Text style={fieldStyles.label}>{label}</Text><TextInput style={fieldStyles.input} value={value} onChangeText={onChange} keyboardType="decimal-pad" />{range !== "–" && <Text style={fieldStyles.hint}>{t("styleSuggestedRange", { range })}</Text>}</>;
}

function ChoiceField({ values, selected, onSelect }: {values: string[]; selected: string; onSelect: (value: string) => void}) {
    const labels: Record<string, string> = { DRY: "dry", SEMI_DRY: "semiDry", MEDIUM: "mediumLevel", SEMI_SWEET: "semiSweet", SWEET: "sweet", STILL: "mobileStill", PETILLANT: "mobilePetillant", SPARKLING: "mobileSparkling" };
    return <View>{values.map(value => <Pressable key={value} style={[fieldStyles.option, selected === value && fieldStyles.optionSelected]} onPress={() => onSelect(value)}><Text>{t(labels[value])}</Text></Pressable>)}</View>;
}
