export interface VulnerabilityFinding {
  cweId: string;
  title: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | string;
  lineNumber: number;
  explanation: string;
  fixedCode: string;
}

export interface CodeReviewReport {
  id?: number;
  language: string;
  riskScore: number;
  summary: string;
  findings: VulnerabilityFinding[];
  latencyMs?: number;
  createdAt?: string;
}

export interface CodeReviewScan {
  id: number;
  language: string;
  code: string;
  riskScore: number;
  summary?: string;
  findingsJson?: string;
  findings?: VulnerabilityFinding[];
  latencyMs: number;
  createdAt: string;
}