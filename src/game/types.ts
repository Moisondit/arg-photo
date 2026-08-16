export type Route = 'reset' | 'complete';

export interface Progress {
  archiveUnlocked: boolean;
  memoriesUnlocked: boolean;
  finalGateUnlocked: boolean;
  route: Route | null;
}
