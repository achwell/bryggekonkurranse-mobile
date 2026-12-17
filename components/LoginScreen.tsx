import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { loginScreenStyles } from "../theme";
import { t } from "../i18n";

type Props = {
    host: string;
    email: string;
    password: string;
    busy: boolean;
    error: string;
    onHostChange: (value: string) => void;
    onEmailChange: (value: string) => void;
    onPasswordChange: (value: string) => void;
    onLogin: () => void;
};

export function LoginScreen(props: Props) {
    const [showHelp, setShowHelp] = useState(false);

    return <SafeAreaView style={loginScreenStyles.page}><ScrollView><View style={loginScreenStyles.hero}><Text style={loginScreenStyles.brand}>{t("mobileBrand")}</Text><Text style={loginScreenStyles.heroTitle}>{t("mobileWelcome")}</Text><Text style={loginScreenStyles.light}>{t("mobileLoginDescription")}</Text></View><View style={loginScreenStyles.form}><Text style={loginScreenStyles.label}>{t("mobileServerAddress")}</Text><TextInput style={loginScreenStyles.input} value={props.host} onChangeText={props.onHostChange} autoCapitalize="none"/><Pressable onPress={() => setShowHelp(!showHelp)}><Text style={loginScreenStyles.helpToggle}>{showHelp ? t("mobileHideConnectionHelp") : t("mobileShowConnectionHelp")}</Text></Pressable>{showHelp && <ConnectionHelp />}<Text style={loginScreenStyles.label}>{t("email")}</Text><TextInput style={loginScreenStyles.input} value={props.email} onChangeText={props.onEmailChange} autoCapitalize="none" keyboardType="email-address"/><Text style={loginScreenStyles.label}>{t("password")}</Text><TextInput style={loginScreenStyles.input} value={props.password} onChangeText={props.onPasswordChange} secureTextEntry/><Pressable style={loginScreenStyles.button} onPress={props.onLogin}><Text style={loginScreenStyles.buttonText}>{props.busy ? t("mobileLoggingIn") : t("signIn")}</Text></Pressable>{props.error ? <Text style={loginScreenStyles.error}>{props.error}</Text> : null}</View></ScrollView></SafeAreaView>;
}

function ConnectionHelp() {
    return <View style={loginScreenStyles.helpCard}><Text style={loginScreenStyles.helpTitle}>{t("mobileConnectionHelpTitle")}</Text><Text style={loginScreenStyles.helpText}>1. {t("mobileWifiStep")}</Text><Text style={loginScreenStyles.helpText}>2. {t("mobileIpStep")}</Text><Text style={loginScreenStyles.helpText}>3. {t("mobileAddressStep")}</Text><Text selectable style={loginScreenStyles.address}>{t("mobileExampleAddress")}</Text><Text style={loginScreenStyles.helpText}>4. {t("mobileBackendStep")}</Text><Text style={loginScreenStyles.helpText}>{t("mobileLocalhostNote")}</Text></View>;
}


