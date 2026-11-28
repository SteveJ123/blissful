import { Routes } from '@angular/router';
import { BlissfulHolisticHubComponent } from './components/blissful-holistic-hub.component/blissful-holistic-hub.component';
import { Prices } from './components/prices/prices';

export const routes: Routes = [
    {path: "", component: BlissfulHolisticHubComponent},
    {path: "prices", component: Prices}
];
