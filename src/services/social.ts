export interface SocialConnectorSettings {
  provider: 'youtube' | 'instagram' | 'tiktok' | 'facebook' | 'x' | 'custom';
  accountId?: string;
  profileUrl?: string;
}

export interface SocialContentInsight {
  id: string;
  title: string;
  views: number;
  engagementRate: number;
  publishedAt?: string;
}

export async function fetchSocialInsights(_settings: SocialConnectorSettings): Promise<SocialContentInsight[]> {
  return [
    { id: 'v-1', title: 'Top Performing Video', views: 12450, engagementRate: 6.3, publishedAt: '2026-04-01' },
    { id: 'v-2', title: 'Recent Post', views: 5400, engagementRate: 4.1, publishedAt: '2026-04-03' },
  ];
}
