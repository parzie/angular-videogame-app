import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-videogames',
  imports: [FormsModule],
  templateUrl: './videogames.html',
  styleUrl: './videogames.css',
})
export class Videogames {
  protected videogames: { name: string; platform: string; releaseDate: string }[] = [
    {
      name: 'The Legend of Zelda: Breath of the Wild',
      platform: 'Nintendo Switch',
      releaseDate: 'March 3, 2017',
    },
    {
      name: 'God of War',
      platform: 'PlayStation 4',
      releaseDate: 'April 20, 2018',
    },
    {
      name: 'Red Dead Redemption 2',
      platform: 'PlayStation 4, Xbox One, PC',
      releaseDate: 'October 26, 2018',
    },
  ];

  protected newVideogame = { name: '', platform: '', releaseDate: '' };

  addVideogame() {
    if (this.newVideogame.name && this.newVideogame.platform && this.newVideogame.releaseDate) {
      this.videogames.push({ ...this.newVideogame });
      this.newVideogame = { name: '', platform: '', releaseDate: '' };
    }
  }
} 
