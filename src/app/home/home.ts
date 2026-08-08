import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  userEmail = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!currentUser.email) {
      this.router.navigate(['/login']);
    } else {
      this.userEmail = currentUser.email;
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
