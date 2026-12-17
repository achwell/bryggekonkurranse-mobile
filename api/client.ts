import * as SecureStore from "expo-secure-store";
import { languageFromDevice, t } from "../i18n";

export function createApiClient(host: string) {
    const url = (path: string) => `${host.replace(/\/$/, "")}/api/v1${path}`;

    async function getCsrfToken() {
        const response = await fetch(url("/auth/csrf"), { credentials: "include", headers: { "Accept-Language": languageFromDevice() } });
        if (!response.ok) throw Error(t("mobileCsrfFailure", { status: response.status }));
        const csrf = await response.json();
        await SecureStore.setItemAsync("csrf", csrf.token);
        return csrf;
    }

    async function request(path: string, init: RequestInit = {}) {
        const method = (init.method ?? "GET").toUpperCase();
        const csrf = ["GET", "HEAD", "OPTIONS", "TRACE"].includes(method) ? null : await getCsrfToken();
        const response = await fetch(url(path), {
            ...init,
            credentials: "include",
            headers: {
                Accept: "application/json",
                "Accept-Language": languageFromDevice(),
                ...(init.body ? { "Content-Type": "application/json" } : {}),
                ...(csrf ? { [csrf.headerName]: csrf.token } : {}),
                ...init.headers
            }
        });
        if (!response.ok) {
            const body = await response.text();
            let detail = body.trim();
            if (detail) {
                try {
                    const problem = JSON.parse(detail) as { detail?: string; message?: string; title?: string };
                    detail = problem.detail ?? problem.message ?? problem.title ?? detail;
                } catch {
                    // Keep a plain text response as the error message.
                }
            }
            if (response.status === 401) throw Error(t("mobileSessionExpired"));
            if (response.status === 403) throw Error(detail || t("mobileForbidden"));
            throw Error(detail || response.statusText || t("mobileApiError", { status: response.status }));
        }
        return response.status === 204 ? null : response.json();
    }

    async function login(email: string, password: string) {
        const csrf = await getCsrfToken();
        const body = new URLSearchParams({ email, password });
        const response = await fetch(url("/auth/login"), {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/x-www-form-urlencoded", [csrf.headerName]: csrf.token },
            body: body.toString()
        });
        if (response.status === 401) throw Error(t("mobileLoginRejected"));
        if (!response.ok) throw Error(t("mobileLoginFailure", { status: response.status }));
        // Authentication changes the session; prime a token belonging to the new session.
        await getCsrfToken();
    }

    return { request, login };
}
