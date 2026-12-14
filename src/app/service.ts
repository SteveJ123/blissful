import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { tap } from 'rxjs';

export type UserRole = 'user' | 'admin';

export interface ShopProduct {
  id: number | string;
  name: string;
  price: number;
  imageUrl: string;
}

export interface ProductPayload {
  name: string;
  price: number;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root',
})
export class Service {
private platformId = inject(PLATFORM_ID);
  private http = inject(HttpClient);

  private readonly STORAGE_KEY = 'role';
  // private readonly apiUrl = 'http://localhost:3000/api/products';
  private readonly apiUrl = 'https://blissfulholistichub.com/api/products';

  readonly role = signal<any>(this.readRoleFromStorage());
  readonly isAdmin = computed(() => this.role() === 'admin');

  readonly products = signal<any[]>([]);
  readonly loading = signal(false);

  private readRoleFromStorage(): UserRole {
    if (!isPlatformBrowser(this.platformId)) {
      return 'user';
    }
    const stored = localStorage.getItem(this.STORAGE_KEY)?.toLowerCase().trim();
    return stored === 'admin' ? 'admin' : 'user';
  }

  setRole(newRole: UserRole): void {
    this.role.set(newRole);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.STORAGE_KEY, newRole);
    }
  }

  refreshRole(): void {
    this.role.set(this.readRoleFromStorage());
  }

  clearRole(): void {
    this.role.set('user');
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.STORAGE_KEY);
    }
  }

  private roleHeaders(): HttpHeaders {
    return new HttpHeaders({
      'x-user-role': this.role(),
    });
  }

  loadProducts() {
    this.loading.set(true);
    return this.http.get<any[]>(this.apiUrl).pipe(
      tap({
        next: (items:any) => {
          // this.products.set(items.products ?? []);
          return items.products;
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      })
    );
  }

  createProduct(payload: ProductPayload) {
    return this.http
      .post<ShopProduct>(this.apiUrl, payload, { headers: this.roleHeaders() })
      .pipe(
        tap((created) => {
          this.products.update((list) => [created, ...list]);
        })
      );
  }

  updateProduct(id: number | string, payload: ProductPayload) {
    return this.http
      .put<ShopProduct>(`${this.apiUrl}/${id}`, payload, { headers: this.roleHeaders() })
      .pipe(
        tap((updated) => {
          this.products.update((list) =>
            list.map((item) => (item.id === id ? updated : item))
          );
        })
      );
  }

  deleteProduct(id: number | string) {
    return this.http
      .delete(`${this.apiUrl}/${id}`, { headers: this.roleHeaders() })
      .pipe(
        tap(() => {
          this.products.update((list) => list.filter((item) => item.id !== id));
        })
      );
  }
}