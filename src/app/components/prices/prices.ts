import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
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
  imports: [CommonModule, FormsModule, RouterLink, Nav, Footer],
  styleUrl: './prices.css',
  templateUrl: './prices.html',
})
export class Prices implements  OnInit, OnDestroy {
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
      tierLabel: 'One Month Plan',
      tierClass: 'text-[#706268]',
      durationBadge: '4 Weeks',
      title: 'Blissful Awakening',
      description:
        'Your introduction to holistic wellness, self-discovery and mindful living.',
      priceLabel: 'Rs 1999/-',
      periodLabel: 'Face Yoga for Upper Face',
      savingsLabel: ' Early Bird: Rs 500/- discount',
      amountInPaise: 199900,
      ctaLabel: 'Select 1-Month Plan',
      cardClass: 'bg-white border border-[#E6DCDA] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xs',
      priceClass: 'font-display text-4xl font-semibold text-[#2A2226] tabular-nums',
      buttonClass:
        'w-full inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#2A2226] bg-[#FAF8F6] hover:bg-[#F3ECEA] border border-[#D8CAC6] rounded-lg transition-colors min-h-[44px] cursor-pointer',
      features: [
        { boldPrefix: '12/12/26', text: ' Fabulous Forehead Challenge' },
        { boldPrefix: '19/12/26', text: 'Enticing Eyebrow Challenge' },
        { boldPrefix: '26/12/26', text: 'Elegant Eyes Challenge' },
        { boldPrefix: '02/01/2027', text: 'Revision of the three weeks classes taken and Q&A session' },        
      ],            
      
    },
    {
      id: 'two-months',
      value: 'Two Months Plan',
      tierLabel: 'Two Months Plan',
      tierClass: 'text-[#4E6857]',
      durationBadge: '8 Weeks',
      title: 'Blissful Transformation',
      description:
        'A deeper journey towards emotional balance, inner healing and persnal growth.',
      priceLabel: 'Rs 3,999/-',
      periodLabel: 'Face Yoga for Upper Face and for the Mid Face',
      savingsLabel: ' Early Bird: Rs 500/- discount',
      amountInPaise: 399900,
      ctaLabel: 'Select 2-Month Plan',
      cardClass: 'bg-white border border-[#E6DCDA] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xs',
      priceClass: 'font-display text-4xl font-semibold text-[#2A2226] tabular-nums',
      buttonClass:
        'w-full inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-[#2A2226] bg-[#FAF8F6] hover:bg-[#F3ECEA] border border-[#D8CAC6] rounded-lg transition-colors min-h-[44px] cursor-pointer',
      features: [
        { boldPrefix: '12/12/26', text: ' Fabulous Forehead Challenge' },
        { boldPrefix: '19/12/26', text: 'Enticing Eyebrow Challenge' },
        { boldPrefix: '26/12/26', text: 'Elegant Eyes Challenge' },
        { boldPrefix: '02/01/2027', text: 'Revision of the three weeks classes taken and Q&A session' },
        { boldPrefix: '09/01/2027', text: ' Cherubic Cheeks Challenge' },
        { boldPrefix: '16/01/2027', text: ' Smooth Nasolabial Folds Challenge' },
        { boldPrefix: '23/01/2027', text: ' Luscious Lips Challenge' },
        { boldPrefix: '30/01/2027', text: ' Revision of the three weeks classes taken and Q&A session' },
        
      ],
      
      
    },
    {
      id: 'three-months',
      value: 'Three Months Plan',
      tierLabel: 'Three Months Plan',
      tierClass: 'text-[#8E4A5C]',
      durationBadge: '12 Weeks',
      title: 'Blissful Mastery',
      description:
        'An immersive journey towards holistic well-being, self-empowerment and lasting lifestyle transformation',
      priceLabel: 'Rs 5,999/-',
      periodLabel: 'Face Yoga for Upper Face, Mid Face, and lower face',
      savingsLabel: 'Early Bird: Rs 500/- discount',
      amountInPaise: 599900,
      ctaLabel: 'Select 3-Month Plan',
      highlighted: true,
      cardClass:
        'bg-white border-2 border-[#8E4A5C] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative',
      priceClass: 'font-display text-4xl font-semibold text-[#8E4A5C] tabular-nums',
      buttonClass:
        'w-full inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium text-white bg-[#8E4A5C] hover:bg-[#753949] rounded-lg transition-colors min-h-[44px] cursor-pointer',
      features: [
        { boldPrefix: '12/12/26', text: ' Fabulous Forehead Challenge' },
        { boldPrefix: '19/12/26', text: 'Enticing Eyebrow Challenge' },
        { boldPrefix: '26/12/26', text: 'Elegant Eyes Challenge' },
        { boldPrefix: '02/01/2027', text: 'Revision of the three weeks classes taken and Q&A session' },
        { boldPrefix: '09/01/2027', text: ' Cherubic Cheeks Challenge' },
        { boldPrefix: '16/01/2027', text: ' Smooth Nasolabial Folds Challenge' },
        { boldPrefix: '23/01/2027', text: ' Luscious Lips Challenge' },
        { boldPrefix: '30/01/2027', text: ' Revision of the three weeks classes taken and Q&A session' },
        { boldPrefix: '06/02/2027', text: ' Chiselled Jawline Challenge' },
        { boldPrefix: '13/02/2027', text: ' Defined Chin Challenge' },
        { boldPrefix: '20/02/2027', text: ' Swan Neck Challenge' },
        { boldPrefix: '27/02/2027', text: ' Revision of the three weeks classes taken and Q&A session' },        
      ],
    },
  ];

  comparisonRows: PlanComparisonRow[] = [
    { feature: 'Duration', oneMonth: '4 Weeks', twoMonths: '8 Weeks', threeMonths: '12 weeks (Dec–Feb)' },
    {
      feature: 'Session Format with Recording',
      oneMonth: '4 Live Sessions ',
      twoMonths: '8 Live Sessions',
      threeMonths: '12 Live sessions',
    },
    {
      feature: 'Core Focus',
      oneMonth: 'Upper Face + Revision & Q&A',
      twoMonths: 'Uppr Face & Mid Face + Revision & Q&A',
      threeMonths: 'Upper, Mid & Lower Face + Revision & Q&A',
    },
    {
      feature: 'Special Offer',
      oneMonth: 'Rs 500 Early Bird Discount',
      twoMonths: 'Rs 500 Early Bird Discount',
      threeMonths: 'Rs 500 Early Bird Discount',
    },
    {
      feature: 'Plan Fee',
      oneMonth: 'Rs 1,999/-',
      twoMonths: 'Rs 3,999/-',
      threeMonths: 'Rs 5,999',
      isFeeRow: true,
    },
  ];

  selectedPlan = computed<any>(() => {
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

// Early bird applies strictly before 3rd December 2026 (local time)
// private readonly earlyBirdCutoff = new Date(2026, 11, 3, 0, 0, 0, 0);
// private readonly earlyBirdDiscountPaise = 50000; // Rs 500 = 50,000 paise

// isEarlyBirdActive(now: Date = new Date()): boolean {
//   return now < this.earlyBirdCutoff;
// }

private readonly earlyBirdDiscountPaise = 50000; // ₹500

// readonly serverEarlyBirdActive = signal<boolean>(true);

isEarlyBirdActive(): boolean {
  return true;
}

private seo = inject(Seo);



// readonly isEarlyBirdActive = computed<boolean>(() => new Date() < this.earlyBirdCutoff);

// readonly selectedPlanPricing = computed(() => {
//   const plan = this.selectedPlan();
//   const active = this.isEarlyBirdActive();
//   const basePaise = plan.amountInPaise;
//   const discountPaise = active ? this.earlyBirdDiscountPaise : 0;
//   const finalPaise = Math.max(basePaise - discountPaise, 100);
//   const formatRs = (paise: number) => `Rs ${Math.round(paise / 100).toLocaleString('en-IN')}/-`;

//   return {
//     active,
//     basePaise,
//     discountPaise,
//     finalPaise,
//     originalLabel: formatRs(basePaise),
//     discountLabel: formatRs(discountPaise),
//     finalLabel: formatRs(finalPaise),
//   };
// });

getEffectiveAmountInPaise(plan: WellnessPlanOption, now: Date = new Date()): number {
  const discounted = plan.amountInPaise - this.earlyBirdDiscountPaise;
  // return this.isEarlyBirdActive(now) ? Math.max(discounted, 100) : plan.amountInPaise;
   return this.serverEarlyBirdActive()
    ? Math.max(discounted, 100)
    : plan.amountInPaise;
}

readonly serverEarlyBirdActive = signal<boolean>(true);
// private readonly earlyBirdDiscountPaise = 50000;

async ngOnInit(): Promise<void> {
  // try {
  //   const res = await fetch('https://blissfulholistichub.com/api/offer-status');
  //   if (res) {
  //     const status = await res.json();      
  //     if (typeof status.earlyBirdActive === 'boolean') {
  //       this.serverEarlyBirdActive.set(status.earlyBirdActive);
  //     }
  //   }
  // } catch {
  //   // Keep current fallback if offline
  // }
// SEO Configuration
  this.seo.updateSEO(
    'Face Yoga Pricing Plans | Blissful Holistic Hub',
    'Explore 1-month, 2-month and 3-month Face Yoga programs at Blissful Holistic Hub. Compare pricing, live sessions, course benefits and enrol in our holistic wellness programs.',
    'https://blissfulholistichub.com/prices'
  );

  // Existing early bird discount logic
  this.serverEarlyBirdActive.set(true);

    this.serverEarlyBirdActive.set(true);
}

readonly selectedPlanPricing = computed(() => {
  const plan = this.selectedPlan();
  const active = this.serverEarlyBirdActive();
  const basePaise = plan.amountInPaise;
  const discountPaise = active ? this.earlyBirdDiscountPaise : 0;
  const finalPaise = Math.max(basePaise - discountPaise, 100);
  const formatRs = (paise: number) => `Rs ${Math.round(paise / 100).toLocaleString('en-IN')}/-`;

  return {
    active,
    basePaise,
    discountPaise,
    finalPaise,
    originalLabel: formatRs(basePaise),
    discountLabel: formatRs(discountPaise),
    finalLabel: formatRs(finalPaise),
  };
});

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

    const effectiveAmountInPaise = this.getEffectiveAmountInPaise(plan);
    const earlyBirdApplied = this.isEarlyBirdActive();

    const payload = {
      fullName,
      email,
      whatsappNumber,
      amount: effectiveAmountInPaise,
      originalAmount: plan.amountInPaise,
      earlyBirdApplied,
      coursename: plan.value,
      language: 'English',
    };
    // http://localhost:3000 
    this.submitting.set(true);
          // localStorage.setItem('register', JSON.stringify(plan));
          //       window.location.href = '/thank-you';
          
    
    // localStorage.setItem('register', JSON.stringify(plan));
    // window.location.href = '/thank-you';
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
              //   localStorage.setItem('register', JSON.stringify(plan));
              // window.location.href = '/thank-you';
                localStorage.setItem('register', JSON.stringify(plan));
                window.location.href = '/thank-you';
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


// ₹500 discount (50000 paise)
private readonly discountInPaise = 50000;

// Calculate discounted price
getDiscountedAmountInPaise(plan: WellnessPlanOption): number {
  return Math.max(
    plan.amountInPaise - this.discountInPaise,
    0
  );
}

// Format amount in Indian currency
formatPrice(amountInPaise: number): string {
  return `Rs ${(
    amountInPaise / 100
  ).toLocaleString('en-IN')}/-`;
}


  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }
}