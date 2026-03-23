import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faMagnifyingGlass, faLocation, faCloud, faCloudRain } from '@fortawesome/free-solid-svg-icons';
import { WeatherService } from '../Services/weather.service';

@Component({
  selector: 'app-left-container',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './left-container.component.html',
  styleUrls: ['./left-container.component.css']
})
export class LeftContainerComponent {

  // FontAwesome icons
  faMagnifyingGlass = faMagnifyingGlass;
  faLocation = faLocation;
  faCloud = faCloud;
  faCloudRain = faCloudRain;

  constructor(public weatherService: WeatherService) {}

  onSearch(location: string) {
    this.weatherService.cityName = location;
    this.weatherService.getData();
  }
}