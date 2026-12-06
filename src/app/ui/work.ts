import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../core/i18n.service';
import { ProjectsService } from '../core/projects.service';
import { RevealDirective } from '../core/reveal.directive';

@Component({
  selector: 'app-work',
  imports: [RevealDirective, RouterLink],
  templateUrl: './work.html',
  styleUrl: './work.scss',
})
export class WorkComponent implements OnInit {
  protected readonly i18n = inject(I18nService);
  protected readonly store = inject(ProjectsService);
  protected readonly projects = this.store.projects;

  protected readonly sizes = '(min-width: 900px) 600px, 92vw';

  /** AVIF first: the same picture at about a third less than the WebP. */
  protected avifSrcset(image: string): string {
    const base = image.replace(/\.jpe?g$/i, '');
    return `${base}-800.avif 800w, ${base}.avif 1600w`;
  }

  protected webpSrcset(image: string): string {
    const base = image.replace(/\.jpe?g$/i, '');
    return `${base}-800.webp 800w, ${base}.webp 1600w`;
  }

  protected isSvg(image: string): boolean {
    return /\.svg$/i.test(image);
  }

  protected jpgSrcset(image: string): string {
    const base = image.replace(/\.jpe?g$/i, '');
    return `${base}-800.jpg 800w, ${image} 1600w`;
  }

  ngOnInit(): void {
    this.store.load();
  }
}
