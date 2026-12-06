import { Component } from '@angular/core';
import { HeroComponent } from './hero';
import { WorkComponent } from './work';
import { ServicesComponent } from './services';
import { AboutComponent } from './about';
import { ContactComponent } from './contact';
import { TestimonialsComponent } from './testimonials';

/**
 * The home page: the one long scrolling page, as a route instead of a condition in
 * `app.html`. Coming back from a project page now mounts this component once rather
 * than re-rendering every section from scratch, and each section stays where it is.
 *
 * Order is deliberate: the work comes before the prices, because a visitor wants to
 * see the proof before the menu.
 */
@Component({
  selector: 'app-home',
  imports: [
    HeroComponent,
    WorkComponent,
    ServicesComponent,
    AboutComponent,
    ContactComponent,
    TestimonialsComponent,
  ],
  template: `
    <app-hero />
    <app-work />
    <app-services />
    <app-about />
    <app-contact />
    <app-testimonials />
  `,
})
export class HomeComponent {}
