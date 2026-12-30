import { Component, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';

interface DocLink {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.scss',
})
export class AppComponent {
  constructor(iconRegistry: MatIconRegistry) {
    // Use Material Symbols (loaded in index.html) as the default glyph set for every <mat-icon>.
    iconRegistry.setDefaultFontSetClass('material-symbols-outlined');
  }

  protected readonly links: DocLink[] = [
    { path: '/', label: 'Getting started', icon: 'rocket_launch' },
    { path: '/endpoints', label: 'API & endpoints', icon: 'api' },
    { path: '/standards', label: 'PDF/A standards', icon: 'workspace_premium' },
    { path: '/examples', label: 'Examples', icon: 'photo_library' },
    { path: '/fonts', label: 'Fonts & scripts', icon: 'language' },
    { path: '/configuration', label: 'Configuration', icon: 'settings' },
    { path: '/docker', label: 'Docker & architectures', icon: 'dns' },
    { path: '/kubernetes', label: 'Kubernetes (Helm)', icon: 'deployed_code' },
    { path: '/how-it-works', label: 'How it works', icon: 'account_tree' },
  ];
}
