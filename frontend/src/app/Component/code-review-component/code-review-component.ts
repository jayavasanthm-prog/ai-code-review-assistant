import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  CodeReviewReport,
  CodeReviewScan,
  VulnerabilityFinding,
} from '../../Models/review-models';

import {  ReviewService } from '../../Service/review-service';
import { DatePipe } from '@angular/common';

@Component({
  imports: [CommonModule,FormsModule,DatePipe
  ],
  selector: 'app-code-review-component',
  styleUrl: './code-review-component.scss',
  templateUrl: './code-review-component.html',
})
export class CodeReviewComponent implements OnInit {
  private readonly reviewService = inject(ReviewService);

  readonly languages = ['java', 'python', 'javascript', 'typescript', 'sql', 'c', 'cpp'];

  language = signal<string>('java');
  code = signal<string>(
`#### String query = "SELECT * FROM users WHERE username = '" + userInput + "'";
Statement stmt = conn.createStatement();
ResultSet rs = stmt.executeQuery(query) ####;`
  );

  isAnalyzing = signal<boolean>(false);
  isLoadingHistory = signal<boolean>(false);
  errorMessage = signal<string | null>(null);
  copiedIndex = signal<number | null>(null);

  report = signal<CodeReviewReport | null>(null);
  history = signal<CodeReviewScan[]>([]);
  selectedScanId = signal<number | null>(null);

  riskTier = computed<'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'>(() => {
    const score = this.report()?.riskScore ?? 0;
    if (score >= 80) return 'CRITICAL';
    if (score >= 50) return 'HIGH';
    if (score >= 20) return 'MEDIUM';
    return 'LOW';
  });

  ngOnInit(): void {
    this.loadHistory();
  }

  analyze(): void {
    const snippet = this.code().trim();
    if (!snippet || this.isAnalyzing()) {
      return;
    }

    this.isAnalyzing.set(true);
    this.errorMessage.set(null);
    this.copiedIndex.set(null);

    this.reviewService.analyzeCode(this.language(), snippet).subscribe({
      next: (res) => {
        this.report.set(res);
        this.selectedScanId.set(res.id ?? null);
        this.isAnalyzing.set(false);
        this.loadHistory();
      },
      error: (err) => {
        this.errorMessage.set(
          err?.error?.message ||
            'Failed to analyze code. Ensure Spring Boot (8080) and Ollama (11434) are running.'
        );
        this.isAnalyzing.set(false);
      },
    });
  }

  loadHistory(): void {
    this.isLoadingHistory.set(true);
    this.reviewService.getHistory().subscribe({
      next: (scans) => {
        this.history.set(scans);
        this.isLoadingHistory.set(false);
      },
      error: () => {
        this.isLoadingHistory.set(false);
      },
    });
  }

  selectHistoryScan(scan: CodeReviewScan): void {
    this.selectedScanId.set(scan.id);
    this.language.set(scan.language);
    this.code.set(scan.code);
    this.errorMessage.set(null);
    this.copiedIndex.set(null);

    let parsedFindings: VulnerabilityFinding[] = scan.findings ?? [];
    if (!parsedFindings.length && scan.findingsJson) {
      try {
        parsedFindings = JSON.parse(scan.findingsJson) as VulnerabilityFinding[];
      } catch {
        parsedFindings = [];
      }
    }

    this.report.set({
      id: scan.id,
      language: scan.language,
      riskScore: scan.riskScore,
      summary: scan.summary ?? `Historical scan #${scan.id} (${scan.language})`,
      findings: parsedFindings,
      latencyMs: scan.latencyMs,
      createdAt: scan.createdAt,
    });
  }

  async copyFix(fixedCode: string, index: number): Promise<void> {
    if (!fixedCode) return;
    await navigator.clipboard.writeText(fixedCode);
    this.copiedIndex.set(index);
    setTimeout(() => {
      if (this.copiedIndex() === index) {
        this.copiedIndex.set(null);
      }
    }, 1800);
  }
}
