import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Media } from '../../interfaces/media.interface';

@Injectable({
  providedIn: 'root'
})
export class MediaService {
  private media: Media[] = [
    {
      id: 1,
      title: 'Видео о Шахаде',
      type: 'video',
      url: 'assets/video/Понимание_манхаджа.mp4',
      pillarId: 1
    },
    {
      id: 2,
      title: 'Аудио Шахады',
      type: 'audio',
      url: 'assets/audio/shahada.mp3',
      pillarId: 1
    },
    {
      id: 3,
      title: 'Руководство по Намазу',
      type: 'pdf',
      url: 'assets/docs/namaz.pdf',
      pillarId: 2
    },
    {
      id: 4,
      title: 'Видео о Намазе',
      type: 'video',
      url: 'assets/video/namaz.mp4',
      pillarId: 2
    },
    {
      id: 5,
      title: 'Аудио о Закяте',
      type: 'audio',
      url: 'assets/audio/zakat.mp3',
      pillarId: 3
    },
    {
      id: 6,
      title: 'Видео о Рамадане',
      type: 'video',
      url: 'assets/video/ramadan.mp4',
      pillarId: 4
    },
    {
      id: 7,
      title: 'Руководство по Хаджу',
      type: 'pdf',
      url: 'assets/docs/hajj.pdf',
      pillarId: 5
    }
  ];

  getMedia(): Observable<Media[]> {
    return of(this.media);
  }

  getMediaByPillarId(pillarId: number): Observable<Media[]> {
    const filteredMedia = this.media.filter(m => m.pillarId === pillarId);
    return of(filteredMedia);
  }
}
