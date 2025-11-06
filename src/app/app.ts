import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User } from './user/user';

@Component({
  selector: 'app-root',
  standalone: true, // ✅ very important
  imports: [RouterOutlet,User],
  templateUrl: './app.html',
  styleUrl: './app.css',


})
export class App {
  protected readonly title = signal('reuse-component');
  users = ['Anil','Dimpal','Suman','Rajan','Kajal'];
}
