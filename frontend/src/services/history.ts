export interface AnalysisHistoryItem {
  id: string;
  createdAt: string;
  totalClaims: number;
  falseClaims: number;
  riskLevel: "Low" | "Medium" | "High";
  riskScore: number;
  analysisData: unknown;
}

const HISTORY_KEY = "truthlens_analysis_history";

export function getAnalysisHistory(): AnalysisHistoryItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  const stored = localStorage.getItem(HISTORY_KEY);

  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function saveAnalysisToHistory(
  item: AnalysisHistoryItem
): void {
  const history = getAnalysisHistory();

  const updatedHistory = [item, ...history];

  localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify(updatedHistory)
  );
}

export function deleteAnalysisFromHistory(
  id: string
): void {
  const history = getAnalysisHistory();

  const updatedHistory = history.filter(
    (item) => item.id !== id
  );

  localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify(updatedHistory)
  );
}

export function clearAnalysisHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}