import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Pillar } from '../../interfaces/pillar.interface';
import { PillarsService } from '../../core/services/pillars.service';
import { AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';
import { CardComponent } from '../../components/card/card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AsyncPipe, CardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  pillars$!: Observable<Pillar[]>;

  private pillarsService: PillarsService = inject (PillarsService);
  private router: Router = inject(Router)

  ngOnInit() {
    this.pillars$ = this.pillarsService.getPillars();
  }

  goToDetails(id: number) {
    this.router.navigate(['/pillar', id]);
  }
}
