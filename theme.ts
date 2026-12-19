import { StyleSheet } from "react-native";

export const colors = {
    forest: "#172b23",
    gold: "#ad8542",
    goldLight: "#d6b878",
    paper: "#f4f3ed",
    white: "#ffffff",
    muted: "#7a817c",
    border: "#e8e8e0",
    error: "#973c31"
} as const;

export const fieldStyles = StyleSheet.create({
    card: { backgroundColor: colors.white, borderRadius: 15, padding: 16, marginTop: 13, borderColor: colors.border, borderWidth: 1 },
    label: { fontSize: 13, fontWeight: "700", color: "#46514a", marginTop: 13, marginBottom: 7 },
    hint: { color: colors.muted, fontSize: 13, marginTop: 5 },
    input: { backgroundColor: colors.white, borderRadius: 11, borderWidth: 1, borderColor: "#e0e2dc", padding: 13, fontSize: 16 },
    multiline: { minHeight: 85, textAlignVertical: "top", backgroundColor: colors.white, borderRadius: 11, borderWidth: 1, borderColor: "#e0e2dc", padding: 13, fontSize: 16 },
    option: { padding: 10, borderWidth: 1, borderColor: "#eee", borderRadius: 8, marginTop: 6 },
    optionSelected: { borderColor: colors.gold, backgroundColor: "#faf5e9" },
    button: { backgroundColor: colors.gold, padding: 15, borderRadius: 11, alignItems: "center", marginTop: 18 },
    buttonText: { color: colors.white, fontWeight: "800", fontSize: 16 },
    disabledButton: { opacity: 0.5 }
});


export const appStyles = StyleSheet.create({
    page: { flex: 1, backgroundColor: "#f4f3ed" },
    hero: { backgroundColor: "#172b23", padding: 28, paddingTop: 70, paddingBottom: 36 },
    heroSmall: { backgroundColor: "#172b23", padding: 24, paddingTop: 45, paddingBottom: 18 },
    brand: { color: "#d6b878", fontWeight: "800", letterSpacing: 2, fontSize: 12 },
    heroTitle: { color: "#fff", fontWeight: "800", fontSize: 29, marginTop: 23, marginBottom: 9 },
    light: { color: "#fff", fontSize: 15, marginTop: 12 },
    pad: { padding: 20 },
    label: { fontSize: 13, fontWeight: "700", color: "#46514a", marginTop: 13, marginBottom: 7 },
    input: { backgroundColor: "#fff", borderRadius: 11, borderWidth: 1, borderColor: "#e0e2dc", padding: 13, fontSize: 16 },
    button: { backgroundColor: "#ad8542", padding: 15, borderRadius: 11, alignItems: "center", marginTop: 18 },
    buttonText: { color: "#fff", fontWeight: "800", fontSize: 16 },
    hint: { color: "#7a817c", marginTop: 6, fontSize: 14 },
    title: { fontSize: 27, fontWeight: "800", color: "#172b23", marginTop: 14, marginBottom: 6 },
    card: { backgroundColor: "#fff", borderRadius: 15, padding: 16, marginTop: 13, borderColor: "#e8e8e0", borderWidth: 1 },
    itemTitle: { fontSize: 17, fontWeight: "800", color: "#172b23" },
    tabs: { flexDirection: "row", backgroundColor: "#fff", padding: 7 },
    tab: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 8 },
    selectedTab: { backgroundColor: "#172b23" },
    tabText: { fontSize: 11, fontWeight: "700", color: "#637068" },
    selectedText: { color: "#fff" },
    back: { color: "#98763d", fontWeight: "700" },
    error: { color: "#973c31", backgroundColor: "#f9e5e2", padding: 12, borderRadius: 9, marginTop: 14 },
    logout: { backgroundColor: "#fff", padding: 15, alignItems: "center" },
    logoutText: { color: "#805246", fontWeight: "700" },
    styleOption: { padding: 10, borderWidth: 1, borderColor: "#eee", borderRadius: 8, marginTop: 6 },
    styleChosen: { borderColor: "#ad8542", backgroundColor: "#faf5e9" },
    multiline: { minHeight: 85, textAlignVertical: "top" },
    helpToggle: { color: "#98763d", fontWeight: "700", marginTop: 12 },
    helpCard: { backgroundColor: "#fff", borderRadius: 12, padding: 15, marginTop: 10, borderWidth: 1, borderColor: "#e8e8e0" },
    helpTitle: { fontSize: 17, fontWeight: "800", color: '#172b23', marginBottom: 8 },
    helpText: { fontSize: 14, lineHeight: 20, color: '#59625c', marginTop: 6 },
    address: { fontSize: 16, fontWeight: '800', color: '#172b23', backgroundColor: '#f4f3ed', padding: 10, borderRadius: 8, marginTop: 8 }
});



export const competitionDetailStyles = StyleSheet.create({
    back: { color: colors.gold, fontWeight: "700" },
    title: { fontSize: 27, fontWeight: "800", color: colors.forest, marginTop: 14, marginBottom: 6 },
    card: { backgroundColor: colors.white, borderRadius: 15, padding: 16, marginTop: 13, borderColor: colors.border, borderWidth: 1 },
    name: { fontSize: 17, fontWeight: "800", color: colors.forest },
    hint: { color: colors.muted, marginTop: 6, fontSize: 14 },
    controls: { backgroundColor: colors.white, borderRadius: 12, padding: 12, marginTop: 12 },
    label: { fontSize: 13, fontWeight: "700", color: "#46514a", marginTop: 8, marginBottom: 5 },
    input: { backgroundColor: colors.white, borderRadius: 8, borderWidth: 1, borderColor: colors.border, padding: 10, fontSize: 16 },
    pagination: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10 },
    controlButton: { padding: 9, borderRadius: 8, borderWidth: 1, borderColor: colors.border },
});

export const competitionListStyles = StyleSheet.create({
    title: { fontSize: 27, fontWeight: "800", color: colors.forest, marginTop: 14, marginBottom: 6 },
    hint: { color: colors.muted, marginTop: 6, fontSize: 14 },
    card: { backgroundColor: colors.white, borderRadius: 15, padding: 16, marginTop: 13, borderColor: colors.border, borderWidth: 1 },
    name: { fontSize: 17, fontWeight: "800", color: colors.forest },
    label: { fontSize: 13, fontWeight: "700", color: "#46514a", marginTop: 8, marginBottom: 5 },
    input: { backgroundColor: colors.white, borderRadius: 8, borderWidth: 1, borderColor: colors.border, padding: 10, fontSize: 16 },
    pagination: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10 },
    controlButton: { padding: 9, borderRadius: 8, borderWidth: 1, borderColor: colors.border },
});

export const competitionTabStyles = StyleSheet.create({
    tabs: { flexDirection: "row", backgroundColor: "#fff", padding: 7 },
    tab: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 8 },
    selectedTab: { backgroundColor: "#172b23" },
    tabText: { fontSize: 11, fontWeight: "700", color: "#637068" },
    selectedText: { color: "#fff" }
});

export const judgeReviewStyles = StyleSheet.create({
    name: { fontSize: 17, fontWeight: "800", color: colors.forest },
    hint: { color: colors.muted, marginTop: 6, fontSize: 14 }
});

export const loginScreenStyles = StyleSheet.create({
    page: { flex: 1, backgroundColor: "#f4f3ed" },
    hero: { backgroundColor: "#172b23", padding: 28, paddingTop: 70, paddingBottom: 36 },
    brand: { color: "#d6b878", fontWeight: "800", letterSpacing: 2, fontSize: 12 },
    heroTitle: { color: "#fff", fontWeight: "800", fontSize: 29, marginTop: 23, marginBottom: 9 },
    light: { color: "#fff", fontSize: 15, marginTop: 12 },
    form: { padding: 20 },
    label: { fontSize: 13, fontWeight: "700", color: "#46514a", marginTop: 13, marginBottom: 7 },
    input: { backgroundColor: "#fff", borderRadius: 11, borderWidth: 1, borderColor: "#e0e2dc", padding: 13, fontSize: 16 },
    button: { backgroundColor: "#ad8542", padding: 15, borderRadius: 11, alignItems: "center", marginTop: 18 },
    buttonText: { color: "#fff", fontWeight: "800", fontSize: 16 },
    helpToggle: { color: "#98763d", fontWeight: "700", marginTop: 12 },
    helpCard: { backgroundColor: "#fff", borderRadius: 12, padding: 15, marginTop: 10, borderWidth: 1, borderColor: "#e8e8e0" },
    helpTitle: { fontSize: 17, fontWeight: "800", color: "#172b23", marginBottom: 8 },
    helpText: { fontSize: 14, lineHeight: 20, color: "#59625c", marginTop: 6 },
    address: { fontSize: 16, fontWeight: "800", color: "#172b23", backgroundColor: "#f4f3ed", padding: 10, borderRadius: 8, marginTop: 8 },
    error: { color: "#973c31", backgroundColor: "#f9e5e2", padding: 12, borderRadius: 9, marginTop: 14 }
});
