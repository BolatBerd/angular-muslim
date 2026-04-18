import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ImanPillar } from '../../interfaces/iman-pillar.interface';

@Injectable({
  providedIn: 'root'
})
export class ImanPillarsService {
  private imanPillars: ImanPillar[] = [
    { id: 1, title: 'Вера в Аллаха', description: 'Вера в единого Бога, Аллаха.' },
    { id: 2, title: 'Вера в Ангелов', description: 'Вера в ангелов Аллаха.' },
    { id: 3, title: 'Вера в Писания', description: 'Вера в священные книги, ниспосланные Аллахом.' },
    { id: 4, title: 'Вера в Пророков', description: 'Вера в пророков Аллаха.' },
    { id: 5, title: 'Вера в Судный день', description: 'Вера в день воскрешения и суда.' },
    { id: 6, title: 'Вера в Предопределение', description: 'Вера в предопределение Аллаха.' }
  ];

  getImanPillars(): Observable<ImanPillar[]> {
    return of(this.imanPillars);
  }
}
