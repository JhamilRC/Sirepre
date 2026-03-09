import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from 'src/environments/environment';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { HttpParams, HttpHeaders } from '@angular/common/http';


import { HttpErrorResponse } from '@angular/common/http';
import { User } from '@auth/interfaces/user.interface';
import { AuthResponse } from '@auth/interfaces/auth-response.interface';

type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';
type RolType = 'adm' | 'mon' | 'rep';
const baseUrl = environment.baseUrl;

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _rolType = signal<RolType>('adm');
  private _authStatus = signal<AuthStatus>('checking');
  private _user = signal<User | null>(null);
  private _token = signal<string | null>(localStorage.getItem('token'));

  private http = inject(HttpClient);

  checkStatusResource = rxResource({
    loader: () => this.checkStatus(),
  });

  authStatus = computed<AuthStatus>(() => {
    if (this._authStatus() === 'checking') return 'checking';

    if (this._user()) {
      return 'authenticated';
    }

    return 'not-authenticated';
  });

  user = computed(() => this._user());
  token = computed(this._token);
  isAdmin = computed(() => {
    // return this._user()?.roles.includes('adm') ?? false;
    return this._user()?.roles?.some(r => r === 'adm' || r === 'mon') ?? false;

  });

  getRol = computed(() => {
    return this._user()?.roles[0]|| '';
    //return this._user()?.roles[0]|| '';

  });
  
  // rolesAdmin = computed(() => this._user()?.roles);

  login(email: string, password: string): Observable<boolean> {
    return this.http
      .post<AuthResponse>(`${baseUrl}/ValidaUser`, {
        nombreusuario: email,
        clave: password,
      })
      .pipe(
        map((resp) => this.handleAuthSuccess(resp)),
        catchError((error: any) => this.handleAuthError(error))
      );
  }

  checkStatus(): Observable<boolean> {
    const token = localStorage.getItem('token');

    if (!token) {
      this.logout();
      return of(false);
    }

    return this.http
      .get<AuthResponse>(`${baseUrl}/datos`, {
        // headers: {
        //   Authorization: `Bearer ${token}`,
        // },
      })
      .pipe(
        map((resp) => this.handleAuthSuccess(resp)),
        catchError((error: any) => this.handleAuthError(error))
      );
  }

  logout() {
    this._user.set(null);
    this._token.set(null);
    this._authStatus.set('not-authenticated');
    localStorage.removeItem('token');
    localStorage.removeItem('idusuario');
  }

  private handleAuthSuccess({ token, user }: AuthResponse) {
    this._user.set(user);    
    this._authStatus.set('authenticated');
    this._token.set(token);
    localStorage.setItem('token', token);
    localStorage.setItem('idusuario', user.id);

    return true;
  }

  private handleAuthError(error: any) {
    this.logout();
    return of(false);
  }
}
