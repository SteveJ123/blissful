import { Routes } from '@angular/router';
import { BlissfulHolisticHubComponent } from './components/blissful-holistic-hub.component/blissful-holistic-hub.component';
import { Prices } from './components/prices/prices';
import { ThankYou } from './components/thank-you/thank-you';
import { Contact } from './components/contact/contact';
import { Shop } from './components/shop/shop';

export const routes: Routes = [
    {path: "", component: BlissfulHolisticHubComponent},
    {path: "prices", component: Prices},
    {path: 'thank-you', component: ThankYou},
    {path: 'contact', component: Contact},
    {path: 'shop', component: Shop}
];
