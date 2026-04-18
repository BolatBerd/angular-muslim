import { Component, Input, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Media } from '../../interfaces/media.interface';
import { MediaService } from '../../core/services/media.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-media-list',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './media-list.component.html',
  styleUrl: './media-list.component.scss'
})
export class MediaListComponent implements OnInit {
  @Input() pillarId!: number;
  media$!: Observable<Media[]>;

  constructor(private mediaService: MediaService) {}

  ngOnInit() {
    this.media$ = this.mediaService.getMediaByPillarId(this.pillarId);
  }
}
