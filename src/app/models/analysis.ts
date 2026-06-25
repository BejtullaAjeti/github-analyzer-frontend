export interface AnalysisResult {
  targetType: 'user' | 'repository';
  query: string;
  username: string;
  displayName?: string;
  avatarUrl?: string;
  profileUrl: string;
  bio?: string;
  location?: string;
  registrationDate: string;
  commitCount: number;
  commitCountScope: string;
  primaryLanguage?: string;
  languageScope: string;
  languages: LanguageShare[];
  repoCount: number;
  repos: RepoSummary[];
  activity: ActivityItem[];
  lastCommitDate: string | null;
  analyzedAt: string;
}

export interface LanguageShare {
  name: string;
  percentage: number;
  bytes: number;
  color: string;
}

export interface RepoSummary {
  name: string;
  fullName: string;
  description?: string;
  url: string;
  primaryLanguage?: string;
  stars: number;
  forks: number;
  openIssues: number;
  isFork: boolean;
  defaultBranch: string;
  updatedAt: string;
  pushedAt: string;
}

export interface ActivityItem {
  type: string;
  repo: string;
  description: string;
  occurredAt: string;
  url?: string;
}

export interface APIErrorResponse {
  error?: {
    code?: string;
    message?: string;
  };
}
