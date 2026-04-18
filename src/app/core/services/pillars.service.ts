import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Pillar } from '../../interfaces/pillar.interface';

@Injectable({
  providedIn: 'root'
})
export class PillarsService {
  private pillars: Pillar[] = [
    {
      id: 1,
      title: 'Шахада',
      shortDescription: 'Свидетельство веры в единого Бога и пророка Мухаммеда.',
      fullDescription: 'Шахада - это первое и основное свидетельство веры в исламе. Она состоит из двух частей: свидетельства о том, что нет бога кроме Аллаха, и что Мухаммед - Его посланник.'
    },
    {
      id: 2,
      title: 'Намаз',
      shortDescription: 'Пятикратная молитва, обязательная для мусульман.',
      fullDescription: 'Намаз - это обязательная пятикратная молитва, которую мусульмане совершают пять раз в день. Она включает в себя определенные движения и чтение Корана.'
    },
    {
      id: 3,
      title: 'Закят',
      shortDescription: 'Обязательный налог на имущество для помощи нуждающимся.',
      fullDescription: 'Закят - это обязательный налог в исламе, который выплачивается с накопленного имущества. Он предназначен для помощи бедным и нуждающимся.'
    },
    {
      id: 4,
      title: 'Пост (Рамадан)',
      shortDescription: 'Обязательный пост в месяц Рамадан.',
      fullDescription: 'Пост в месяц Рамадан - это обязательное воздержание от еды, питья, курения и других удовольствий от рассвета до заката. Это время духовного очищения.'
    },
    {
      id: 5,
      title: 'Хадж',
      shortDescription: 'Паломничество в Мекку, обязательное для тех, кто может себе позволить.',
      fullDescription: 'Хадж - это паломничество в Мекку, которое каждый мусульманин должен совершить хотя бы раз в жизни, если он в состоянии это сделать.'
    }
  ];

  getPillars(): Observable<Pillar[]> {
    return of(this.pillars);
  }

  getPillarById(id: number): Observable<Pillar | undefined> {
    const pillar = this.pillars.find(p => p.id === id);
    return of(pillar);
  }
}
