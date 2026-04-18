export interface Media {
  id: number;
  title: string;
  type: 'video' | 'audio' | 'pdf';
  url: string;
  pillarId: number;
}
