import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Aquí inyectarás HttpClient cuando conectes con Node.js
  // constructor(private http: HttpClient) {}

  register(userData: any): Observable<any> {
    // Memoria temporal: Guardamos en localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const exists = users.find((u: any) => u.email === userData.email);

    if (exists) {
      return throwError(() => new Error('El usuario ya existe'));
    }

    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));

    // Simulación de latencia de red para preparar el salto al backend real
    return of({ success: true, message: 'Registro exitoso' }).pipe(delay(500));
  }

  login(credentials: any): Observable<any> {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === credentials.email && u.password === credentials.password);

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      return of({ success: true, token: 'fake-jwt-token-123' }).pipe(delay(500));
    }

    return throwError(() => new Error('Credenciales inválidas'));
  }

  logout() {
    localStorage.removeItem('currentUser');
  }
}
