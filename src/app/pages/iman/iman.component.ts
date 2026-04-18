import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ImanPillar } from '../../interfaces/iman-pillar.interface';
import { ImanPillarsService } from '../../core/services/iman-pillars.service';
import { AsyncPipe } from '@angular/common';
import { CardComponent } from '../../components/card/card.component';

@Component({
  selector: 'app-iman',
  standalone: true,
  imports: [AsyncPipe, CardComponent],
  templateUrl: './iman.component.html',
  styleUrl: './iman.component.scss'
})
export class ImanComponent implements OnInit {
  imanPillars$!: Observable<ImanPillar[]>;

  constructor(private imanPillarsService: ImanPillarsService) {}

  ngOnInit() {
    this.imanPillars$ = this.imanPillarsService.getImanPillars();
  }
}
