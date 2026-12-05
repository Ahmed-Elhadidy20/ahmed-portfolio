import { Component, OnInit, inject } from '@angular/core';
import { I18nService } from '../core/i18n.service';
import { ProjectsService } from '../core/projects.service';
import { RevealDirective } from '../core/reveal.directive';

@Component({
  selector: 'app-work',
  imports: [RevealDirective],
  templateUrl: './work.html',
  styleUrl: './work.scss',
})
export class WorkComponent implements OnInit {
  protected readonly i18n = inject(I18nService);
  protected readonly store = inject(ProjectsService);
  protected readonly projects = this.store.projects;

  ngOnInit(): void {
    this.store.load();
  }
}
