import { Service } from '@angular/core';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CodeReviewReport, CodeReviewScan } from '../Models/review-models';

@Service()
export class ReviewService {
    private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/reviews';

  analyzeCode(language: string, code: string): Observable<CodeReviewReport> {
    return this.http.post<CodeReviewReport>(`${this.baseUrl}/analyze`, {
      language,
      code,
    });
  }

  getHistory(): Observable<CodeReviewScan[]> {
    return this.http.get<CodeReviewScan[]>(`${this.baseUrl}/history`);
  }
}
