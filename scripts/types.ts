export interface FetchResult {
  updated: number;
  errors: number;
  deleted: number;
}

export type SyncMode = 'incremental' | 'full-sync' | 'force';

export interface FetchStateEntry {
  lastSuccessfulRun: string;
  lastFullSync: string;
}

export interface FetchState {
  [label: string]: FetchStateEntry;
}
