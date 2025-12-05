export interface ActionItem {
  serviceName: string;
  riskDescription: string;
  actionType: 'DELETE' | 'OPTIMIZE' | 'ARCHIVE';
  impactLevel: 'HIGH' | 'MEDIUM' | 'LOW';
  steps: string[];
}

export interface AnalysisResult {
  privacyScore: number; // 0 to 100
  riskLevel: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW' | 'EXCELLENT';
  summary: string;
  recommendations: ActionItem[];
}

export interface GroundingResult {
  text: string;
  links: { title: string; url: string }[];
}

export enum AppView {
  HOME = 'HOME',
  SCAN = 'SCAN',
  DASHBOARD = 'DASHBOARD',
  TOOLS = 'TOOLS'
}
