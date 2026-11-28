import { Component, OnDestroy, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, callback: (resp: { error?: { description?: string } }) => void) => void;
    };
  }
}

export interface WellnessPlanOption {
  id: 'one-month' | 'two-months' | 'three-months';
  value: string;
  tierLabel: string;
  tierClass: string;
  durationBadge: string;
  title: string;
  description: string;
  priceLabel: string;
  periodLabel: string;
  savingsLabel: string;
  amountInPaise: number;
  ctaLabel: string;
  highlighted?: boolean;
  cardClass: string;
  priceClass: string;
  buttonClass: string;
  features: { boldPrefix: string; text: string }[];
}

export interface PlanComparisonRow {
  feature: string;
  oneMonth: string;
  twoMonths: string;
  threeMonths: string;
  isFeeRow?: boolean;
}

export interface MonthSyllabus {
  monthTitle: string;
  focusArea: string;
  feeLabel: string;
  sessions: { date: string; topic: string }[];
}

@Component({
  selector: 'app-prices',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styleUrl: './prices.css',
  templateUrl: './prices.html',
})
export class Prices implements OnDestroy {
  mobileMenuOpen = signal(false);
  modalOpen = signal(false);
  submitting = signal(false);
  errorMessage = signal<string | null>(null);
  syllabusOpen = signal(true);

  selectedPlanValue = signal<string>('Three Months Plan');
  participantName = '';
  participantPhone = '';
  participantEmail = '';

  syllabusMonths: MonthSyllabus[] = [
    {
      monthTitle: '1st Month',
      focusArea: 'Face Yoga for Upper Face',
      feeLabel: 'Rs 1,999/-',
      sessions: [
        { date: '12/12/26', topic: 'Live Program – Fabulous Forehead Challenge' },
        { date: '19/12/26', topic: 'Live Program – Enticing Eyebrow Challenge' },
        { date: '26/12/26', topic: 'Live Program – Elegant Eyes Challenge' },
        { date: '02/01/2027', topic: 'Live Program – Revision of the three weeks classes taken and Q&A session' },
      ],
    },
    {
      monthTitle: '2nd Month',
      focusArea: 'Face Yoga for the Mid Face',
      feeLabel: 'Rs 3,999/-',
      sessions: [
        { date: '09/01/2027', topic: 'Live Program – Cherubic Cheeks Challenge' },
        { date: '16/01/2027', topic: 'Live Program – Smooth Nasolabial Folds Challenge' },
        { date: '23/01/2027', topic: 'Live Program – Luscious Lips Challenge' },
        { date: '30/01/2027', topic: 'Live Program – Revision of the three weeks classes taken and Q&A session' },
      ],
    },
    {
      monthTitle: '3rd Month',
      focusArea: 'Face Yoga for Lower Face',
      feeLabel: 'Rs 5,999/-',
      sessions: [
        { date: '06/02/2027', topic: 'Live Program – Chiselled Jawline Challenge' },
        { date: '13/02/2027', topic: 'Live Program – Defined Chin Challenge' },
        { date: '20/02/2027', topic: 'Live Program – Swan Neck Challenge' },
        { date: '27/02/2027', topic: 'Live Program – Revision of the three weeks classes taken and Q&A session' },
      ],
    },
  ];

  plans: WellnessPlanOption[] = [
    {
      id: 'one-month',
      value: 'One Month Plan',
      tierLabel: 'Foundation',
      tierClass: 'text-[#706268]',
      durationBadge: '4 Weeks',
      title: 'One Month Plan',
      description:
        'Ideal for building a calm evening routine, releasing daily tension, and learning core Face Yoga & breath habits.',
      priceLabel: 'Rs 999/-',
      periodLabel: '/ 1 month',
      savingsLabel: 'All-inclusive evening wellness access',
      amountInPaise: 99900,
      ctaLabel: 'Select 1-Month Plan',
      cardClass: 'bg-white border border-[#E6DCDA] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xs',
      priceClass: 'font-display text-4xl font-semibold text-[#2A2226] tabular-nums',
      buttonClass:
        'w-full inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#2A2226] bg-[#FAF8F6] hover:bg-[#F3ECEA] border border-[#D8CAC6] rounded-lg transition-colors min-h-[44px] cursor-pointer',
      features: [
        { boldPrefix: '12 Guided Live Sessions', text: ' (3 sessions per week · 8:00 PM – 9:00 PM IST)' },
        { boldPrefix: 'Chanting & Sukshma Vyayama', text: ' for neck, shoulder & posture relief' },
        { boldPrefix: 'Foundational Face Yoga', text: ' exercises & relaxing jaw/brow massages' },
        { boldPrefix: 'Prana Awakening', text: ' evening breathwork for deeper sleep' },
        { boldPrefix: '', text: 'Weekly practice notes & participant WhatsApp group support' },
      ],
    },
    {
      id: 'two-months',
      value: 'Two Months Plan',
      tierLabel: 'Renewal',
      tierClass: 'text-[#4E6857]',
      durationBadge: '8 Weeks',
      title: 'Two Months Plan',
      description:
        'Designed for deeper muscle memory, visible facial radiance, and steadier emotional balance through busy weeks.',
      priceLabel: 'Rs 1,799/-',
      periodLabel: '/ 2 months',
      savingsLabel: 'Save Rs 199/- compared to monthly',
      amountInPaise: 179900,
      ctaLabel: 'Select 2-Month Plan',
      cardClass: 'bg-white border border-[#E6DCDA] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xs',
      priceClass: 'font-display text-4xl font-semibold text-[#2A2226] tabular-nums',
      buttonClass:
        'w-full inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#2A2226] bg-[#FAF8F6] hover:bg-[#F3ECEA] border border-[#D8CAC6] rounded-lg transition-colors min-h-[44px] cursor-pointer',
      features: [
        { boldPrefix: '24 Guided Live Sessions', text: ' across two full months of practice' },
        { boldPrefix: 'Progressive Sukshma Vyayama', text: ' sequences for joint mobility & stamina' },
        { boldPrefix: 'Complete Face Yoga & Lymphatic Massage', text: ' routines for natural glow' },
        { boldPrefix: 'Extended Chanting & Prana Awakening', text: ' for stress resilience' },
        { boldPrefix: '', text: 'Bi-weekly check-ins, routine sheets & priority Q&A with Dr. Rekha Rani' },
      ],
    },
    {
      id: 'three-months',
      value: 'Three Months Plan',
      tierLabel: 'Comprehensive Experience · Starts 12 Dec',
      tierClass: 'text-[#8E4A5C]',
      durationBadge: '3 Months · Zoom @ 8:30 PM',
      title: 'Three Months Plan',
      description:
        'Comprehensive holistic experience combining Chanting, Sukshma Vyayama, and Prana Awareness, commencing 12th December at 8:30 PM on Zoom.',
      priceLabel: 'Rs 5,999/-',
      periodLabel: '(3rd Month · Rs 1,999 / Rs 3,999 / Rs 5,999)',
      savingsLabel: 'Early Bird: Rs 500/- discount before 3rd December 2027',
      amountInPaise: 599900,
      ctaLabel: 'Select 3-Month Plan',
      highlighted: true,
      cardClass:
        'bg-white border-2 border-[#8E4A5C] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative',
      priceClass: 'font-display text-4xl font-semibold text-[#8E4A5C] tabular-nums',
      buttonClass:
        'w-full inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-white bg-[#8E4A5C] hover:bg-[#753949] rounded-lg transition-colors min-h-[44px] cursor-pointer',
      features: [
        { boldPrefix: '1 Live Session / Week + 2 Recordings', text: ' commencing 12th December at 8:30 PM on Zoom' },
        { boldPrefix: '1st Month (Upper Face):', text: ' Rs 1,999 — Forehead, Eyebrow, Eyes + Revision & Q&A' },
        { boldPrefix: '2nd Month (Mid Face):', text: ' Rs 3,999 — Cheeks, Nasolabial Folds, Lips + Revision & Q&A' },
        { boldPrefix: '3rd Month (Lower Face):', text: ' Rs 5,999 — Jawline, Chin, Swan Neck + Revision & Q&A' },
        { boldPrefix: 'Early Bird Offer:', text: ' Rs 500 discount on payment before 3rd December 2027' },
      ],
    },
  ];

  comparisonRows: PlanComparisonRow[] = [
    { feature: 'Duration', oneMonth: '4 Weeks', twoMonths: '8 Weeks', threeMonths: '3 Months (Dec–Feb)' },
    {
      feature: 'Session Format',
      oneMonth: '12 Live Sessions',
      twoMonths: '24 Live Sessions',
      threeMonths: '1 Live/Wk + 2 Recordings (8:30 PM Zoom)',
    },
    {
      feature: 'Core Focus',
      oneMonth: 'Foundation & Breath',
      twoMonths: 'Progressive & Lymphatic',
      threeMonths: 'Upper, Mid & Lower Face + Revision & Q&A',
    },
    {
      feature: 'Special Offer',
      oneMonth: 'Standard Access',
      twoMonths: 'Weekly Notes & Support',
      threeMonths: 'Rs 500 Early Bird Discount (< 3 Dec 2027)',
    },
    {
      feature: 'Plan Fee',
      oneMonth: 'Rs 999/-',
      twoMonths: 'Rs 1,799/-',
      threeMonths: 'Rs 1,999 / Rs 3,999 / Rs 5,999',
      isFeeRow: true,
    },
  ];

  selectedPlan = computed<WellnessPlanOption>(() => {
    return this.plans.find((p) => p.value === this.selectedPlanValue()) ?? this.plans[2];
  });

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  toggleSyllabus(): void {
    this.syllabusOpen.update((v) => !v);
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

  onPlanSelectChange(value: string): void {
    this.selectedPlanValue.set(value);
  }

  async onEnrollSubmit(): Promise<void> {
    this.errorMessage.set(null);

    const fullName = this.participantName.trim();
    const whatsappNumber = this.participantPhone.trim();
    const email = this.participantEmail.trim();
    const plan = this.selectedPlan();

    if (!fullName) {
      this.errorMessage.set('Please enter your full name.');
      return;
    }

    const phoneRegex = /^(?:\+91|91|0)?[6-9]\d{9}$/;
    if (!phoneRegex.test(whatsappNumber.replace(/\s+/g, ''))) {
      this.errorMessage.set('Please enter a valid 10-digit mobile number.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.errorMessage.set('Please enter a valid email address.');
      return;
    }

    const payload = {
      fullName,
      email,
      whatsappNumber,
      amount: plan.amountInPaise,
      coursename: plan.value,
      language: 'English',
    };

    this.submitting.set(true);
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
          name: 'Blissful Holistic Hub',
          description: plan.value,
          order_id: data.order_id,
          prefill: {
            name: fullName,
            email,
            contact: whatsappNumber,
          },
          theme: { color: '#8E4A5C' },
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
                this.errorMessage.set(verifyData.message || 'Payment verification failed.');
              }
            } catch {
              this.errorMessage.set('Verification network error. Please contact support.');
            }
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (failureResponse) => {
          this.errorMessage.set(
            `Payment Failed: ${failureResponse.error?.description || 'Please try again.'}`
          );
        });
        rzp.open();
      } else {
        this.errorMessage.set(data.message || 'Registration failed. Please try again.');
      }
    } catch {
      this.errorMessage.set('Unable to reach server right now. Please try again later.');
    } finally {
      this.submitting.set(false);
    }
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }
}