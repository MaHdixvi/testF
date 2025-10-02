import { enableProdMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideServerRendering } from '@angular/platform-server';
import { App } from './app/app';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

export const app = () =>
  bootstrapApplication(App, {
    providers: [
      provideServerRendering(), // فقط همین کافیست
    ],
  });
