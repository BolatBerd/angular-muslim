import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { Pillar } from '../../interfaces/pillar.interface';
import { PillarsService } from '../../core/services/pillars.service';
import { AsyncPipe } from '@angular/common';
import { MediaListComponent } from '../../components/media-list/media-list.component';

@Component({
  selector: 'app-pillar-details',
  standalone: true,
  imports: [AsyncPipe, MediaListComponent],
  templateUrl: './pillar-details.component.html',
  styleUrl: './pillar-details.component.scss'
})
export class PillarDetailsComponent implements OnInit {
  pillar$!: Observable<Pillar | undefined>;

  constructor(
    private route: ActivatedRoute,
    private pillarsService: PillarsService
  ) {}

  ngOnInit() {
    this.pillar$ = this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        return this.pillarsService.getPillarById(id);
      })
    );
  }
}
