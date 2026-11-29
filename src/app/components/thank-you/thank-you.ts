import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export type PlanId = 'one-month' | 'two-months' | 'three-months';

export interface WellnessPlanOption {
  id: PlanId;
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

interface ScheduleSessionItem {
  date: string;
  topic: string;
}

interface PlanConfigEntry {
  id: PlanId;
  planName: string;
  groupTitle: string;
  whatsappUrl: string;
  whatsappRoute: string; // Use for internal Angular route if needed, e.g. ['/whatsapp', 'one-month']
  durationLabel: string;
  datesSummary: string;
  feeDisplay: string;
  sessions: ScheduleSessionItem[];
}

const ONE_MONTH_SESSIONS: ScheduleSessionItem[] = [
  { date: '12/12/26', topic: 'Fabulous Forehead Challenge' },
  { date: '19/12/26', topic: 'Enticing Eyebrow Challenge' },
  { date: '26/12/26', topic: 'Elegant Eyes Challenge' },
  { date: '02/01/2027', topic: 'Revision of the three weeks classes taken and Q&A session' },
];

const TWO_MONTH_SESSIONS: ScheduleSessionItem[] = [
  ...ONE_MONTH_SESSIONS,
  { date: '09/01/2027', topic: 'Cherubic Cheeks Challenge' },
  { date: '16/01/2027', topic: 'Smooth Nasolabial Folds Challenge' },
  { date: '23/01/2027', topic: 'Luscious Lips Challenge' },
  { date: '30/01/2027', topic: 'Revision of the three weeks classes taken and Q&A session' },
];

const THREE_MONTH_SESSIONS: ScheduleSessionItem[] = [
  ...TWO_MONTH_SESSIONS,
  { date: '06/02/2027', topic: 'Chiselled Jawline Challenge' },
  { date: '13/02/2027', topic: 'Defined Chin Challenge' },
  { date: '20/02/2027', topic: 'Swan Neck Challenge' },
  { date: '27/02/2027', topic: 'Revision of the three weeks classes taken and Q&A session' },
];

const PLAN_CONFIGS: Record<PlanId, PlanConfigEntry> = {
  'one-month': {
    id: 'one-month',
    planName: 'One Month Plan · Blissful Awakening',
    groupTitle: '1-Month Batch WhatsApp Group',
    whatsappUrl: 'https://chat.whatsapp.com/G5Xh8GNyGXS3d55C2GCnIl?s=sh&p=i&iam=2',
    whatsappRoute: '/whatsapp/one-month',
    durationLabel: '4 Weeks · Upper Face',
    datesSummary: '12/12/26 – 02/01/2027',
    feeDisplay: 'Rs 1,999/-',
    sessions: ONE_MONTH_SESSIONS,
  },
  'two-months': {
    id: 'two-months',
    planName: 'Two Months Plan · Blissful Transformation',
    groupTitle: '2-Month Batch WhatsApp Group',
    whatsappUrl: 'https://chat.whatsapp.com/E39uBgwMaIeF9IbNE8Tnif?s=sh&p=i&iam=2',
    whatsappRoute: '/whatsapp/two-months',
    durationLabel: '8 Weeks · Upper & Mid Face',
    datesSummary: '12/12/26 – 30/01/2027',
    feeDisplay: 'Rs 3,999/-',
    sessions: TWO_MONTH_SESSIONS,
  },
  'three-months': {
    id: 'three-months',
    planName: 'Three Months Plan · Blissful Mastery',
    groupTitle: '3-Month Batch WhatsApp Group',
    whatsappUrl: 'https://chat.whatsapp.com/FaoxCdfMjgD4IY42didI1P?s=sh&p=i&iam=2',
    whatsappRoute: '/whatsapp/three-months',
    durationLabel: '12 Weeks · Full Face & Neck',
    datesSummary: '12/12/26 – 27/02/2027',
    feeDisplay: 'Rs 5,999/-',
    sessions: THREE_MONTH_SESSIONS,
  },
};

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-thank-you',
  styleUrl: './thank-you.css',
  templateUrl: './thank-you.html',
})
export class ThankYou {
private readonly selectedId = signal<PlanId>('three-months');
  private readonly storedPlan = signal<Partial<WellnessPlanOption> | null>(null);
  readonly copied = signal<boolean>(false);

  readonly activeConfig = computed<PlanConfigEntry>(() => {
    const base = PLAN_CONFIGS[this.selectedId()] ?? PLAN_CONFIGS['three-months'];
    const plan = this.storedPlan();
    return {
      ...base,
      planName: plan?.value ? `${plan.value}${plan.title ? ' · ' + plan.title : ''}` : base.planName,
      feeDisplay: plan?.priceLabel || base.feeDisplay,
    };
  });

  ngOnInit(): void {
    const raw = localStorage.getItem('register');
    if (!raw) {
      return;
    }

    try {
      const parsed = JSON.parse(raw) as Partial<WellnessPlanOption>;
      this.storedPlan.set(parsed);

      if (
        parsed.id === 'one-month' ||
        parsed.id === 'two-months' ||
        parsed.id === 'three-months'
      ) {
        this.selectedId.set(parsed.id);
      }
    } catch {
      this.selectedId.set('three-months');
    }
  }

  async copyGroupLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.activeConfig().whatsappUrl);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    } catch {
      this.copied.set(false);
    }
  }
}
