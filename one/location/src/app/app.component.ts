import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html', 
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  currentLocation: string = '';

  ngOnInit() {
    this.currentLocation = window.location.href;
  }
}