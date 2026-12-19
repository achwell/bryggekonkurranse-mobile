import { useEffect, useState } from "react";
import Constants from "expo-constants";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { LoginScreen } from "./components/LoginScreen";
import { CompetitionTabs, CompetitionTab, tabMessages } from "./components/CompetitionTabs";
import { CompetitionList } from "./components/CompetitionList";
import { CompetitionDetail } from "./components/CompetitionDetail";
import { createApiClient } from "./api/client";
import { appStyles as s } from "./theme";
import type { CompetitionItem as Item, EntryStyle } from "./types";
import { languageFromDevice, loadMessages, t } from "./i18n";

const fallbackHost = "http://192.168.10.154:8080";
type PagedList<T> = { items: T[]; page: number; size: number; totalItems: number; totalPages: number };

function getDefaultHost() {
    const devServer = Constants.expoConfig?.hostUri;
    const host = devServer?.split(":")[0];
    // Expo Go's LAN URL exposes the development machine's IP. Use it for the
    // backend too, since both services run on that same machine.
    if (host && /^(\d{1,3}\.){3}\d{1,3}$/.test(host)) {
        return `http://${host}:8080`;
    }
    return fallbackHost;
}

function AppContent() {
    const [host, setHost] = useState(getDefaultHost), [email, setEmail] = useState(""), [password, setPassword] = useState(""), [logged, setLogged] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState(""), [tab, setTab] = useState("Competitions"), [competitions, setCompetitions] = useState<Item[]>([]), [competition, setCompetition] = useState<Item | null>(null), [items, setItems] = useState<Item[]>([]), [styles, setStyles] = useState<EntryStyle[]>([]), [name, setName] = useState(""), [styleId, setStyleId] = useState(""), [abv, setAbv] = useState(""), [ibu, setIbu] = useState(""), [ebc, setEbc] = useState(""), [brewDate, setBrewDate] = useState(""), [productionDate, setProductionDate] = useState(""), [sweetness, setSweetness] = useState(""), [carbonation, setCarbonation] = useState(""), [score, setScore] = useState(""), [feedback, setFeedback] = useState("");
    const [catalogReady, setCatalogReady] = useState(false);
    const [listPage, setListPage] = useState(0);
    const [listSize, setListSize] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [listSearch, setListSearch] = useState("");
    const [listDirection, setListDirection] = useState<"asc" | "desc">("asc");
    const api = createApiClient(host);
    const call = api.request;

    useEffect(() => {
        setCatalogReady(false);
        loadMessages(host, languageFromDevice()).then(() => setCatalogReady(true)).catch(error => setError((error as Error).message));
    }, [host]);

    async function login() {
        setBusy(true);
        setError("");
        try {
            await api.login(email, password);
            setLogged(true);
            await competitionsLoad();
        } catch (e) {
            setError((e as Error).message);
        } finally {
            setBusy(false);
        }
    }

    async function competitionsLoad(page = 0, search = listSearch, direction = listDirection, size = listSize) {
        try {
            const query = new URLSearchParams({ page: String(page), size: String(size), sort: "name", direction, search });
            const response = await call(`/competitions/page?${query}`) as PagedList<Item>;
            setCompetitions(response.items);
            setListPage(response.page);
            setTotalPages(response.totalPages);
        } catch (e) {
            setError((e as Error).message);
        }
    }

    useEffect(() => {
        if (logged) {
            competitionsLoad();
        }
    }, [logged]);

    async function select(c: Item, page = 0, search = listSearch, direction = listDirection, size = listSize) {
        setCompetition(c);
        setError("");
        try {
            const query = new URLSearchParams({ page: String(page), size: String(size), sort: "name", direction, search });
            if (tab === "Entries") {
                const [a, b] = await Promise.all([
                    call(`/competitions/${c.id}/entries/page?${query}`) as Promise<PagedList<Item>>,
                    call(`/competitions/${c.id}/entries/styles`)
                ]);
                setItems(a.items);
                setListPage(a.page);
                setTotalPages(a.totalPages);
                setStyles(b);
            } else if (tab === "Judging") {
                const response = await call(`/competitions/${c.id}/judge-assignments/page?${query}`) as PagedList<Item>;
                setItems(response.items);
                setListPage(response.page);
                setTotalPages(response.totalPages);
            } else if (tab === "Results") {
                const resultQuery = new URLSearchParams({ page: String(page), size: String(size), sort: "rank", direction, search });
                const r = await call(`/competitions/${c.id}/results/page?${resultQuery}`) as PagedList<Item>;
                setItems(r.items);
                setListPage(r.page);
                setTotalPages(r.totalPages);
            } else {
                setItems([]);
            }
        } catch (e) {
            setError((e as Error).message);
        }
    }

    async function submitBeer() {
        if (!competition) {
            return;
        }
        try {
            const selectedStyle = styles.find(style => style.styleId === styleId);
            if (!selectedStyle) throw Error(t("mobileSelectStyle"));
            if (!name.trim()) throw Error(t("mobileEnterName"));
            if (!abv.trim()) throw Error(t("mobileEnterAbv"));
            if (selectedStyle.beverageType === "BEER" && (!ibu.trim() || !ebc.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(brewDate))) {
                throw Error(t("mobileEnterBeerMeasurements"));
            }
            if (selectedStyle.beverageType !== "BEER" && (!/^\d{4}-\d{2}-\d{2}$/.test(productionDate) || !sweetness || !carbonation)) {
                throw Error(t("mobileEnterOtherMeasurements"));
            }
            const parseNumber = (value: string) => Number(value.trim().replace(",", "."));
            const parsedAbv = parseNumber(abv);
            const parsedIbu = parseNumber(ibu);
            const parsedEbc = parseNumber(ebc);
            if (!Number.isFinite(parsedAbv) || (selectedStyle.beverageType === "BEER" && (!Number.isFinite(parsedIbu) || !Number.isFinite(parsedEbc)))) {
                throw Error(t("mobileAbvInvalid"));
            }
            const measurements = selectedStyle.beverageType === "BEER"
                ? { abv: parsedAbv, ibu: parsedIbu, ebc: parsedEbc, brewDate }
                : { abv: parsedAbv, productionDate, sweetness, carbonation };
            await call(`/competitions/${competition.id}/entries`, { method: "POST", body: JSON.stringify({ name, styleId, ...measurements }) });
            setName("");
            setAbv(""); setIbu(""); setEbc(""); setBrewDate(""); setProductionDate(""); setSweetness(""); setCarbonation("");
            setError(t("mobileEntrySubmitted"));
            await select(competition, listPage);
        } catch (e) {
            setError((e as Error).message);
        }
    }

    async function saveReview(item: Item) {
        if (!competition) {
            return;
        }
        try {
            await call(`/competitions/${competition.id}/judge-assignments/${item.assignmentId ?? item.id}`, { method: "PUT", body: JSON.stringify({ score: Number(score), feedback }) });
            setError(t("mobileReviewSaved"));
            setScore("");
            setFeedback("");
            await select(competition, listPage);
        } catch (e) {
            setError((e as Error).message);
        }
    }

    if (!catalogReady) {
        return <SafeAreaView style={s.page}><ActivityIndicator /></SafeAreaView>;
    }
    if (!logged) {
        return <LoginScreen host={host} email={email} password={password} busy={busy} error={error} onHostChange={setHost} onEmailChange={setEmail} onPasswordChange={setPassword} onLogin={login} />;
    }
    return <SafeAreaView style={s.page}><View style={s.heroSmall}><Text style={s.brand}>{t("mobileBrand")}</Text><Text style={s.light}>{t("mobileTagline")}</Text></View><CompetitionTabs active={tab as CompetitionTab} onSelect={selectedTab => { setTab(selectedTab); setCompetition(null); setError(""); setListPage(0); setListSize(10); setListSearch(""); setListDirection("asc"); void competitionsLoad(0, "", "asc", 10); }} /><ScrollView contentContainerStyle={s.pad}>{competition ? <CompetitionDetail competition={competition} tab={tab as CompetitionTab} items={items} styles={styles} name={name} styleId={styleId} abv={abv} ibu={ibu} ebc={ebc} brewDate={brewDate} productionDate={productionDate} sweetness={sweetness} carbonation={carbonation} score={score} feedback={feedback} page={listPage} totalPages={totalPages} size={listSize} search={listSearch} direction={listDirection} onSearchChange={value => { setListSearch(value); void select(competition, 0, value, listDirection); }} onDirectionChange={value => { setListDirection(value); void select(competition, 0, listSearch, value); }} onPageChange={value => { void select(competition, value); }} onSizeChange={size => { setListSize(size); setListPage(0); void select(competition, 0, listSearch, listDirection, size); }} onBack={() => { setCompetition(null); void competitionsLoad(0); }} onNameChange={setName} onStyleSelect={setStyleId} onAbvChange={setAbv} onIbuChange={setIbu} onEbcChange={setEbc} onBrewDateChange={setBrewDate} onProductionDateChange={setProductionDate} onSweetnessChange={setSweetness} onCarbonationChange={setCarbonation} onScoreChange={setScore} onFeedbackChange={setFeedback} onSubmitBeer={submitBeer} onSaveReview={saveReview} /> : <CompetitionList title={t(tabMessages[tab as CompetitionTab])} competitions={competitions} page={listPage} totalPages={totalPages} size={listSize} search={listSearch} direction={listDirection} onSearchChange={value => { setListSearch(value); void competitionsLoad(0, value, listDirection); }} onDirectionChange={value => { setListDirection(value); void competitionsLoad(0, listSearch, value); }} onPageChange={value => { void competitionsLoad(value); }} onSizeChange={size => { setListSize(size); setListPage(0); void competitionsLoad(0, listSearch, listDirection, size); }} onSelect={select} />}{error !== "" && <Message error={error} />}</ScrollView><Pressable style={s.logout} onPress={async () => {
        try {
            await call("/auth/logout", { method: "POST" });
        } catch {
        }
        setLogged(false);
        setCompetition(null);
    }}><Text style={s.logoutText}>{t("signOut")}</Text></Pressable></SafeAreaView>;
}

export default function App() {
    return <SafeAreaProvider><AppContent /></SafeAreaProvider>;
}

function Message({ error }: {error: string}) {
    return error ? <Text style={s.error}>{error}</Text> : null;
}

