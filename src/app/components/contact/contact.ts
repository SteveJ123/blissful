import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Nav } from '../../nav/nav';
import { Footer } from '../../footer/footer';
import { Seo } from '../../seo';

interface ContactFormModel {
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
}

@Component({
  imports: [CommonModule, FormsModule, RouterLink, Nav, Footer],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact implements OnInit{
  private router = inject(Router);

    mobileMenuOpen = signal(false);
  modalOpen = signal(false);
  // submitting = signal(false);
  // errorMessage = signal<string | null>(null);
  syllabusOpen = signal(true);

  selectedPlanValue = signal<string>('Three Months Plan');
  participantName = '';
  participantPhone = '';
  participantEmail = '';


  locationLabel = 'SR Nagar, Hyderabad';
  googleMapsUrl =
    'https://maps.app.goo.gl/YXq3vtKMFmuzngkY8?g_st=iw';

  form: ContactFormModel = {
    name: '',
    phone: '',
    email: '',
    interest: 'Awakening, Transformation & Mastery Plans',
    message: '',
  };

  submitting = signal(false);
  submitted = signal(false);
  errorMessage = signal<string | null>(null);
  copiedPhone = signal(false);

  private seo = inject(Seo);

  ngOnInit(): void {
  this.seo.updateSEO(
    'Contact Us | Blissful Holistic Hub',
    'Contact Blissful Holistic Hub in SR Nagar, Hyderabad for enquiries about Face Yoga, holistic wellness programs, course plans and registrations. Get in touch with our team.',
    'https://blissfulholistichub.com/contact'
  );
}

  submitInquiry(): void {
    this.errorMessage.set(null);

    const trimmedName = this.form.name.trim();
    const digitsOnlyPhone = this.form.phone.replace(/\D/g, '');
    const trimmedEmail = this.form.email.trim();

    if (!trimmedName) {
      this.errorMessage.set('Please enter your full name.');
      return;
    }

    if (digitsOnlyPhone.length < 10) {
      this.errorMessage.set('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      this.errorMessage.set('Please enter a valid email address.');
      return;
    }

    this.submitting.set(true);

    setTimeout(() => {
      this.submitting.set(false);
      this.submitted.set(true);
    }, 300);
  }

  resetForm(): void {
    this.submitted.set(false);
    this.errorMessage.set(null);
    this.form = {
      name: '',
      phone: '',
      email: '',
      interest: 'Awakening, Transformation & Mastery Plans',
      message: '',
    };
  }

  copyPhoneNumber(): void {
    navigator.clipboard?.writeText('9885160094');
    this.copiedPhone.set(true);
    setTimeout(() => this.copiedPhone.set(false), 2000);
  }

  goToPrices(): void {
    this.router.navigate(['/prices']).then(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
openPlanModal(planValue = 'Three Months Plan'): void {
    this.closeMobileMenu();
    this.selectedPlanValue.set(planValue);
    this.errorMessage.set(null);
    this.modalOpen.set(true);
    document.body.style.overflow = 'hidden';
  }
  closePlanModal(): void {
    this.modalOpen.set(false);
    document.body.style.overflow = '';
  }
}
