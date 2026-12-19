import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { competitionListStyles } from "../theme";
import { t } from "../i18n";

export function PageSizeDropdown({ size, onChange }: { size: number; onChange: (size: number) => void }) {
    const [open, setOpen] = useState(false);
    return <View style={{ zIndex: open ? 10 : undefined }}>
        <Pressable accessibilityRole="button" accessibilityLabel={`${t("pageSize")}: ${size}`} accessibilityState={{ expanded: open }} style={[competitionListStyles.controlButton, { borderWidth: 0 }]} onPress={() => setOpen(!open)}>
            <Text>{t("pageSize")}: {size} ▾</Text>
        </Pressable>
        {open && <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 6, padding: 8, backgroundColor: "#fff", borderRadius: 8, borderWidth: 1, borderColor: "#dfe3dc", zIndex: 10, elevation: 4 }}>
            {[10, 25, 50, 100].map(option => <Pressable key={option} accessibilityRole="button" accessibilityState={{ selected: option === size }} style={competitionListStyles.controlButton} onPress={() => { onChange(option); setOpen(false); }}>
                <Text>{option}</Text>
            </Pressable>)}
        </View>}
    </View>;
}
