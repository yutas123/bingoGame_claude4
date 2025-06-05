export interface Song {
  id: number;
  title: string;
  artist: string;
  era: 'legend' | 'golden' | 'edm' | 'tiktok';
  year: number;
  thumbnail: string;
}

export interface DiagnosisResult {
  type: string;
  title: string;
  description: string;
  percentage: number;
  color: string;
  icon: string;
}

export interface UserAnswer {
  songId: number;
  knows: boolean;
}

export type DiagnosisType = 'legend' | 'golden' | 'balanced' | 'modern';

export interface EraStats {
  legend: number;
  golden: number;
  edm: number;
  tiktok: number;
}
