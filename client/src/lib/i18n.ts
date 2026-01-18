import { create } from "zustand";

interface I18nStore {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<string, string>> = {
  EN: {
    "Dashboard": "Dashboard",
    "Cases": "Cases",
    "Citizens": "Citizens",
    "Insights": "Insights",
    "Integrations": "Integrations",
    "Settings": "Settings",
    "Search cases, citizens, or policies...": "Search cases, citizens, or policies...",
    "System Insights": "System Insights",
    "Real-time analytics on case processing and efficiency.": "Real-time analytics on case processing and efficiency.",
    "Case Velocity": "Case Velocity",
    "Incoming vs Completed cases over the last 7 days.": "Incoming vs Completed cases over the last 7 days.",
    "Workload by Department": "Workload by Department",
    "Current distribution of active cases.": "Current distribution of active cases."
  },
  DE: {
    "Dashboard": "Übersicht",
    "Cases": "Fälle",
    "Citizens": "Bürger",
    "Insights": "Einblicke",
    "Integrations": "Integrationen",
    "Settings": "Einstellungen",
    "Search cases, citizens, or policies...": "Suchen Sie nach Fällen, Bürgern oder Richtlinien...",
    "System Insights": "Systemanalysen",
    "Real-time analytics on case processing and efficiency.": "Echtzeitanalysen zur Fallbearbeitung und Effizienz.",
    "Case Velocity": "Fallgeschwindigkeit",
    "Incoming vs Completed cases over the last 7 days.": "Eingehende vs. abgeschlossene Fälle in den letzten 7 Tagen.",
    "Workload by Department": "Arbeitslast nach Abteilung",
    "Current distribution of active cases.": "Aktuelle Verteilung der aktiven Fälle."
  },
  FR: {
    "Dashboard": "Tableau de bord",
    "Cases": "Dossiers",
    "Citizens": "Citoyens",
    "Insights": "Analyses",
    "Integrations": "Intégrations",
    "Settings": "Paramètres",
    "Search cases, citizens, or policies...": "Rechercher des dossiers, des citoyens ou des politiques...",
    "System Insights": "Analyses Système",
    "Real-time analytics on case processing and efficiency.": "Analyses en temps réel sur le traitement des dossiers et l'efficacité.",
    "Case Velocity": "Vélocité des Dossiers",
    "Incoming vs Completed cases over the last 7 days.": "Dossiers entrants vs complétés au cours des 7 derniers jours.",
    "Workload by Department": "Charge de travail par département",
    "Current distribution of active cases.": "Répartition actuelle des dossiers actifs."
  },
  MK: {
    "Dashboard": "Контролна табла",
    "Cases": "Предмети",
    "Citizens": "Граѓани",
    "Insights": "Аналитики",
    "Integrations": "Интеграции",
    "Settings": "Поставки",
    "Search cases, citizens, or policies...": "Пребарувај предмети, граѓани или политики...",
    "System Insights": "Системски Аналитики",
    "Real-time analytics on case processing and efficiency.": "Аналитика во реално време за процесирање на предмети и ефикасност.",
    "Case Velocity": "Брзина на Предмети",
    "Incoming vs Completed cases over the last 7 days.": "Пристигнати наспроти завршени предмети во последните 7 дена.",
    "Workload by Department": "Работно оптоварување по оддел",
    "Current distribution of active cases.": "Тековна распределба на активни предмети."
  }
};

export const useTranslation = create<I18nStore>((set, get) => ({
  language: "EN",
  setLanguage: (lang) => set({ language: lang }),
  t: (key) => {
    const lang = get().language;
    return translations[lang]?.[key] || key;
  },
}));
