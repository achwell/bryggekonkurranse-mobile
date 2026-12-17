export type Language = "nb" | "en";
let catalog: Record<string, string> = {};
let activeLanguage: Language = "nb";

export function languageFromDevice(): Language {
    return Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase().startsWith("en") ? "en" : "nb";
}

export async function loadMessages(host: string, language: Language) {
    const response = await fetch(`${host.replace(/\/$/, "")}/api/v1/messages/${language}`, { credentials: "include", headers: { Accept: "application/json", "Accept-Language": language } });
    if (!response.ok) throw Error(t("mobileTranslationsFailure", { status: response.status }));
    const data: unknown = await response.json();
    const flattened: Record<string, string> = {};
    const visit = (node: unknown) => {
        if (!node || typeof node !== "object" || Array.isArray(node)) return;
        for (const [key, value] of Object.entries(node)) {
            if (typeof value === "string") flattened[key] = value;
            else visit(value);
        }
    };
    visit(data);
    catalog = flattened;
    activeLanguage = language;
}

export function t(key: string, values: Record<string, string | number> = {}) {
    const message = catalog[key] ?? key;
    return message.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name] ?? `{${name}}`));
}

export function formatStyleRange(min?: number | null, max?: number | null, unit = "") {
    const formatter = new Intl.NumberFormat(activeLanguage === "nb" ? "nb-NO" : "en-GB", { maximumFractionDigits: 3, useGrouping: false });
    const withUnit = (value: number) => `${formatter.format(value)}${unit ? ` ${unit}` : ""}`;
    if (min != null && max != null) return `${withUnit(min)}–${withUnit(max)}`;
    if (min != null) return t("minimumRange", { value: withUnit(min) });
    if (max != null) return t("maximumRange", { value: withUnit(max) });
    return "–";
}
