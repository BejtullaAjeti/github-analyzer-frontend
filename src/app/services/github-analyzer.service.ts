import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';

import { APIErrorResponse, AnalysisResult } from '../models/analysis';

declare global {
  interface Window {
    GITHUB_ANALYZER_CONFIG?: {
      apiUrl?: string;
    };
  }
}

@Injectable({ providedIn: 'root' })
export class GitHubAnalyzerService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = (
    window.GITHUB_ANALYZER_CONFIG?.apiUrl ?? 'http://localhost:8080'
  ).replace(/\/$/, '');

  analyze(query: string): Observable<AnalysisResult> {
    return this.http
      .get<AnalysisResult>(`${this.apiUrl}/api/analyze`, { params: { q: query } })
      .pipe(
        catchError((error: HttpErrorResponse) =>
          throwError(() => new Error(this.errorMessage(error))),
        ),
      );
  }

  private errorMessage(error: HttpErrorResponse): string {
    if (error.status === 0) {
      return `The analyzer API is unreachable at ${this.apiUrl}. Start the Go backend and try again.`;
    }
    const response = error.error as APIErrorResponse | undefined;
    return response?.error?.message ?? 'GitHub data could not be loaded. Please try again.';
  }
}
