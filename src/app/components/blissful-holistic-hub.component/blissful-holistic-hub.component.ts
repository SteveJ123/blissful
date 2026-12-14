import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { Nav } from '../../nav/nav';
import { Footer } from '../../footer/footer';
import { Seo } from '../../seo';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, callback: (resp: { error?: { description?: string } }) => void) => void;
    };
  }
}

interface ScheduleSession {
  id: 'day1' | 'day2' | 'day3';
  tabLabel: string;
  date: string;
  time: string;
  theme: string;
  summary: string;
  flow: string[];
}

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  imports: [CommonModule, FormsModule, RouterLink, Nav, Footer],
  selector: 'app-blissful-holistic-hub.component',
  styleUrl: './blissful-holistic-hub.component.css',
  templateUrl: './blissful-holistic-hub.component.html',
})
export class BlissfulHolisticHubComponent implements OnInit {
  // Navigation & Modal state
  mobileMenuOpen = signal(false);
  registerModalOpen = signal(false);

  private router = inject(Router);

  // Before & After comparison state
  comparisonMode = signal<'side-by-side' | 'slider'>('side-by-side');
  sliderPercent = signal(50);

   private seo = inject(Seo);

  ngOnInit(): void {
  this.seo.updateSEO(
    'Blissful Holistic Hub | Face Yoga & Holistic Wellness',
    'Join Blissful Holistic Hub for a 3-day online wellness program featuring face yoga, Sukshma Vyayama, chanting, breathing practices and holistic wellness guidance.',
    'https://blissfulholistichub.com/'
  );
}
  // Schedule tabs state
  activeDayId = signal<'day1' | 'day2' | 'day3'>('day1');

  sessions: ScheduleSession[] = [
    {
      id: 'day1',
      tabLabel: 'Day 01 · Nov 23',
      date: 'November 23rd',
      time: '8:00 PM – 9:00 PM',
      theme: 'Grounding Breath, Gentle Release & Vocal Calm',
      summary:
        'Settle out of daily responsibilities with resonant evening chanting and gentle joint mobilization to release neck, shoulder, and jaw tension.',
      flow: [
        'Opening evening chanting & calming breath awareness',
        'Sukshma Vyayama for neck, shoulders, wrists & spine',
        'Foundational Face Yoga release & gentle breath grounding',
      ],
    },
    {
      id: 'day2',
      tabLabel: 'Day 02 · Nov 25',
      date: 'November 25th',
      time: '8:00 PM – 9:00 PM',
      theme: 'Facial Radiance, Lymphatic Flow & Vital Posture',
      summary:
        'Explore targeted Face Yoga exercises and soothing massages alongside subtle mobility movements to refresh circulation and ease facial strain.',
      flow: [
        'Warm-up Sukshma Vyayama & posture alignment',
        'Face Yoga core toning exercises & lymphatic massages',
        'Prana Awakening breathing & evening relaxation',
      ],
    },
    {
      id: 'day3',
      tabLabel: 'Day 03 · Nov 27',
      date: 'November 27th',
      time: '8:00 PM – 9:00 PM',
      theme: 'Prana Awakening, Emotional Balance & Restful Stillness',
      summary:
        'Bring all four practices together into a sustainable evening ritual that supports calm emotions, vital energy, and deep restful sleep.',
      flow: [
        'Resonant chanting & full-body Sukshma Vyayama flow',
        'Complete Face Yoga & soothing evening self-massage',
        'Guided Prana Awakening & closing stillness',
      ],
    },
  ];

  get activeSession(): ScheduleSession {
    return this.sessions.find((s) => s.id === this.activeDayId()) ?? this.sessions[0];
  }

  // FAQ state
  openFaqIndex = signal<number | null>(null);

  faqs: FaqItem[] = [
    {
      question: '1. How do I attend live sessions?',
      answer:
        'Once you complete your registration, the secure Zoom link and joining instructions will be instantly shared with you via WhatsApp and email.',
    },
    {
      question: '2. Where will the sessions take place?',
      answer:
        'The sessions are conducted online via live interactive Zoom meetings, allowing you to join comfortably from your home.',
    },
    {
      question: '3. What is the language taught in?',
      answer:
        'The program is conducted in simple, accessible English (with easy-to-understand explanations and local interaction where helpful).',
    },
    {
      question: '4. Will I receive recordings if I miss the class?',
      answer:
        "While attending live brings the best pranic energy, registered participants receive summary notes and guidance updates inside our participant group so you won't miss out.",
    },
    {
      question: '5. Is Rs 299 inclusive for all the three days?',
      answer:
        'Yes! The ₹299 entry fee gives you complete all-access entry to all three days of the live wellness immersion.',
    },
    {
      question: '6. How is this program different from others?',
      answer:
        'It is uniquely designed by Dr. K Rekha Rani, combining decades of academic and clinical expertise with authentic Nadi cleansing, Sukshma Vyayama, face yoga, and practical daily breathwork.',
    },
    {
      question: '7. Who can participate?',
      answer:
        'This program is open to both women and men of all adult age groups looking to improve their physical vitality, mental calm, and holistic health.',
    },
  ];

  // Inline form state (#registration-form2 equivalent)
  inlineName = '';
  inlinePhone = '';
  inlineEmail = '';
  inlineFocus = 'Complete 3-Day Holistic Program';
  inlineError = signal<string | null>(null);
  inlineSubmitting = signal(false);
  inquiryReady = signal(false);
  confirmationSummary = signal('');

  // Modal form state (#registration-form equivalent)
  modalName = '';
  modalPhone = '';
  modalEmail = '';
  modalFocus = 'Complete 3-Day Holistic Program';
  modalError = signal<string | null>(null);
  modalSubmitting = signal(false);

  // Fallback tracking for images
  brokenImages = signal<Record<string, boolean>>({});

  onImageError(key: string): void {
    this.brokenImages.update((prev) => ({ ...prev, [key]: true }));
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  openRegisterModal(): void {
    // this.closeMobileMenu();
    // this.modalError.set(null);
    // this.registerModalOpen.set(true);
    // document.body.style.overflow = 'hidden';
    this.router.navigate(['/prices']);
  }

  closeRegisterModal(): void {
    this.registerModalOpen.set(false);
    document.body.style.overflow = '';
  }

  setComparisonMode(mode: 'side-by-side' | 'slider'): void {
    this.comparisonMode.set(mode);
  }

  onSliderChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.sliderPercent.set(Number(target.value));
  }

  selectDay(id: 'day1' | 'day2' | 'day3'): void {
    this.activeDayId.set(id);
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.update((current) => (current === index ? null : index));
  }

  resetInlineForm(): void {
    this.inquiryReady.set(false);
    this.confirmationSummary.set('');
    this.inlineError.set(null);
  }

  private validateInputs(name: string, phone: string, email: string): string | null {
    if (!name.trim()) {
      return 'Please enter your full name.';
    }
    const phoneRegex = /^(?:\+91|91|0)?[6-9]\d{9}$/;
    if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
      return 'Please enter a valid 10-digit mobile number.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    return null;
  }

  async submitInlineRegistration(): Promise<void> {
    this.inlineError.set(null);
    const err = this.validateInputs(this.inlineName, this.inlinePhone, this.inlineEmail);
    if (err) {
      this.inlineError.set(err);
      return;
    }

    this.inlineSubmitting.set(true);
    try {
      await this.processRegistration({
        fullName: this.inlineName.trim(),
        email: this.inlineEmail.trim(),
        whatsappNumber: this.inlinePhone.trim(),
        focus: this.inlineFocus,
        onError: (msg) => this.inlineError.set(msg),
        onSuccessReady: () => {
          this.confirmationSummary.set(
            `Name: ${this.inlineName.trim()} · Phone: ${this.inlinePhone.trim()} · Email: ${this.inlineEmail.trim()} · Focus: ${this.inlineFocus}`
          );
          this.inquiryReady.set(true);
        },
      });
    } finally {
      this.inlineSubmitting.set(false);
    }
  }

  async submitModalRegistration(): Promise<void> {
    this.modalError.set(null);
    const err = this.validateInputs(this.modalName, this.modalPhone, this.modalEmail);
    if (err) {
      this.modalError.set(err);
      return;
    }

    this.modalSubmitting.set(true);
    try {
      await this.processRegistration({
        fullName: this.modalName.trim(),
        email: this.modalEmail.trim(),
        whatsappNumber: this.modalPhone.trim(),
        focus: this.modalFocus,
        onError: (msg) => this.modalError.set(msg),
      });
    } finally {
      this.modalSubmitting.set(false);
    }
  }

  private async processRegistration(params: {
    fullName: string;
    email: string;
    whatsappNumber: string;
    focus: string;
    onError: (msg: string) => void;
    onSuccessReady?: () => void;
  }): Promise<void> {
    const payload = {
      fullName: params.fullName,
      email: params.email,
      whatsappNumber: params.whatsappNumber,
      amount: 29900,
      coursename: 'face yoga',
      language: 'English',
      focus: params.focus,
    };

    try {
      const response = await fetch('https://blissfulholistichub.com/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success && window.Razorpay) {
        const options: Record<string, unknown> = {
          key: data.key_id,
          amount: data.amount,
          currency: data.currency || 'INR',
          name: 'Face Yoga',
          description: 'Registration Fee',
          order_id: data.order_id,
          prefill: {
            name: params.fullName,
            email: params.email,
            contact: params.whatsappNumber,
          },
          theme: {
            color: '#8E4A5C',
          },
          handler: async (paymentResponse: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            try {
              const verifyRes = await fetch('https://blissfulholistichub.com/api/verify-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  razorpay_order_id: paymentResponse.razorpay_order_id,
                  razorpay_payment_id: paymentResponse.razorpay_payment_id,
                  razorpay_signature: paymentResponse.razorpay_signature,
                }),
              });

              const verifyData = await verifyRes.json();
              if (verifyRes.ok && verifyData.success) {
                localStorage.setItem('register', 'register');
                window.location.href = '/thank-you.html';
              } else {
                params.onError(verifyData.message || 'Payment verification failed.');
              }
            } catch {
              params.onError('Verification network error. Please contact support.');
            }
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (failureResponse) => {
          params.onError(
            `Payment Failed: ${failureResponse.error?.description || 'Please try again.'}`
          );
        });
        rzp.open();
        params.onSuccessReady?.();
      } else {
        params.onError(data.message || 'Registration failed.');
      }
    } catch {
      params.onError('Server error. Please try again later.');
    }
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }
}
