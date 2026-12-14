import { ChangeDetectorRef, Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Service } from '../../service';
import { Nav } from '../../nav/nav';
import { Footer } from '../../footer/footer';
import { Seo } from '../../seo';

export interface ShopProduct  {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  purchaseUrl: string;
}

@Component({
  imports: [CommonModule, FormsModule, RouterLink, Nav, Footer],
  standalone: true,
  selector: 'app-shop',
  styleUrl: './shop.css',
  templateUrl: './shop.html',
})
export class Shop implements OnInit {
private shopService = inject(Service);
modalOpen = signal(false);
  readonly currentRole = this.shopService.role;
  readonly isAdmin = this.shopService.isAdmin;
  readonly products = this.shopService.products;
  readonly loading = this.shopService.loading;
  isloading = signal(true);

  name = '';
  price: number | null = null;
  imageUrl = '';
  purchaseUrl = '';

  editingId = signal<number | string | null>(null);
  saving = signal(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);
  brokenImages = signal<Record<string, boolean>>({});

  // Confirmation Popup State
  confirmDialog = signal<any | null>(null);
  private seo = inject(Seo);
  private cd = inject(ChangeDetectorRef);
  itemProducts: any = [];

  ngOnInit(): void {
    this.seo.updateSEO(
    'Online Wellness Shop | Blissful Holistic Hub',
    'Explore wellness products at Blissful Holistic Hub. Discover products selected to support your face yoga, holistic wellness and healthy lifestyle journey.',
    'https://blissfulholistichub.com/shop'
  );
    this.loadProducts();
  }

  loadProducts(){
    this.shopService.loadProducts().subscribe((item:any)=>{
      console.log("item", item)
      this.itemProducts = item.products;
      this.cd.detectChanges();
      this.isloading.set(false);      
    });
  }

  switchRole(role: any): void {
    this.shopService.setRole(role);
    this.cancelEdit();
    this.closeConfirmDialog();
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }

  // Open Yes/No Popup for Edit
  openEditConfirm(product: ShopProduct): void {
    if (!this.isAdmin()) return;
    this.confirmDialog.set({ type: 'edit', product });
  }

  // Open Yes/No Popup for Delete
  openDeleteConfirm(product: ShopProduct): void {
    if (!this.isAdmin()) return;
    this.confirmDialog.set({ type: 'delete', product });
  }

  closeConfirmDialog(): void {
    this.confirmDialog.set(null);
  }

  // Executes when user clicks "Yes" in the popup
  confirmAction(): void {
    const dialog = this.confirmDialog();
    if (!dialog || !this.isAdmin()) {
      this.closeConfirmDialog();
      return;
    }

    this.closeConfirmDialog();

    if (dialog.type === 'edit') {
      this.startEdit(dialog.product);
    } else if (dialog.type === 'delete') {
      this.deleteProduct(dialog.product);
    }
  }

  startEdit(product: ShopProduct): void {
    if (!this.isAdmin()) return;
    this.editingId.set(product.id);
    this.name = product.name;
    this.price = product.price;
    this.imageUrl = product.imageUrl;
    this.purchaseUrl = product.purchaseUrl;
    this.errorMessage.set(null);
    this.successMessage.set(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.editingId.set(null);
    this.name = '';
    this.price = null;
    this.imageUrl = '';
    this.purchaseUrl = '';
  }

  saveProduct(): void {
    this.errorMessage.set(null);
    this.successMessage.set(null);

    if (!this.isAdmin()) {
      this.errorMessage.set('Only admins can add or edit products.');
      return;
    }

    const trimmedName = this.name.trim();
    const trimmedImageUrl = this.imageUrl.trim();
    const trimmedPurchaseUrl = this.purchaseUrl.trim();
    const numericPrice = Number(this.price);

    if (!trimmedName) {
      this.errorMessage.set('Please enter a product name.');
      return;
    }
    if (!trimmedImageUrl || !this.isValidUrl(trimmedImageUrl)) {
      this.errorMessage.set('Please enter a valid image URL (https://..., http://..., or /images/...).');
      return;
    }
    if (!trimmedPurchaseUrl || !this.isValidUrl(trimmedPurchaseUrl)) {
      this.errorMessage.set('Please enter a valid purchase site URL (https://..., http://..., or /...).');
      return;
    }
    if (this.price === null || Number.isNaN(numericPrice) || numericPrice <= 0) {
      this.errorMessage.set('Please enter a valid price greater than 0.');
      return;
    }

    const payload: any = {
      name: trimmedName,
      price: numericPrice,
      imageUrl: trimmedImageUrl,
      purchaseUrl: trimmedPurchaseUrl,
    };

    const currentEditId = this.editingId();
    this.saving.set(true);

    if (currentEditId !== null) {
      this.shopService.updateProduct(currentEditId, payload).subscribe({
        next: (updated) => {
          this.saving.set(false);
          this.cancelEdit();
          this.successMessage.set(`Updated "${updated.name}".`);
          this.loadProducts();
        },
        error: (err) => {
          this.saving.set(false);
          this.errorMessage.set(err?.error?.message || 'Failed to update product.');
        },
      });
    } else {
      this.shopService.createProduct(payload).subscribe({
        next: (created) => {
          this.saving.set(false);
          this.cancelEdit();
          this.successMessage.set(`Added "${created.name}".`);
          this.loadProducts();
        },
        error: (err) => {
          this.saving.set(false);
          this.errorMessage.set(err?.error?.message || 'Failed to add product.');
        },
      });
    }
  }

  deleteProduct(product: ShopProduct): void {
    if (!this.isAdmin()) return;
    this.errorMessage.set(null);
    this.successMessage.set(null);

    this.shopService.deleteProduct(product.id).subscribe({
      next: () => {
        if (this.editingId() === product.id) {
          this.cancelEdit();
        }
        this.successMessage.set(`Deleted "${product.name}".`);
      },
      error: (err) => {
        this.errorMessage.set(err?.error?.message || 'Failed to delete product.');
      },
    });
  }

  getExternalUrl(url: string | null | undefined): string {
    const trimmed = (url ?? '').trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('/')) return trimmed;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^https?:\//i.test(trimmed)) {
      return trimmed.replace(/^(https?):\/+/i, '$1://');
    }
    return `https://${trimmed}`;
  }

  onImageError(id: number | string): void {
    this.brokenImages.update((prev) => ({ ...prev, [String(id)]: true }));
  }

  private isValidUrl(url: string): boolean {
    if (url.startsWith('/')) return true;
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }

  closePlanModal(): void {
    this.modalOpen.set(false);
    document.body.style.overflow = '';
  }
}
