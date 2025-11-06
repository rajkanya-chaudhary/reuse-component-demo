import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user',
  standalone: true, // ✅ very important

  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input() user!:string;
}
