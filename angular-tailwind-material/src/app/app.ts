import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  imports: [
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatToolbarModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly features = signal([
    {
      icon: 'bolt',
      title: 'Angular 22',
      description:
        'Standalone components, signals, strict TypeScript, and modern application configuration.',
    },
    {
      icon: 'palette',
      title: 'Tailwind CSS 4',
      description:
        'Utility-first responsive layouts with the current PostCSS-based integration.',
    },
    {
      icon: 'widgets',
      title: 'Angular Material',
      description:
        'Accessible Material 3 components backed by a customizable Azure theme.',
    },
  ]);
}
