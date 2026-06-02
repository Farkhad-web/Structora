export type ViewState = 'overview' | 'architecture' | 'impact' | 'onboarding' | 'settings';

export interface RepositoryData {
  id: string;
  name: string;
  branch: string;
  components: number;
  services: number;
  documented: number;
  version: string;
}
