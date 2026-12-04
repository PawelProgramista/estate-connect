import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavigationBar } from './layout/navigation-bar/navigation-bar';

@Component({
  imports: [RouterOutlet, NavigationBar],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('estate-connect');
}
