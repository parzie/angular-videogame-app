import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Videogames } from './components/videogames/videogames';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Videogames],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-15-minutes');
}
