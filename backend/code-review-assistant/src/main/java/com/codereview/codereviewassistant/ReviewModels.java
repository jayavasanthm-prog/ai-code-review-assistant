package com.codereview.codereviewassistant;

import java.util.List;

public class ReviewModels {
    public record CodeReviewRequest(
            String language,
            String code
    ) {}

    public record VulnerabilityFinding(
            String cweId,
            String title,
            String severity,      // CRITICAL, HIGH, MEDIUM, LOW
            int lineNumber,
            String explanation,
            String fixedCode
    ) {}

    public record CodeReviewReport(
            int riskScore,        // 0 to 100
            String summary,
            List<VulnerabilityFinding> findings
    ) {}
}