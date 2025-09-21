import { Routes }       from '@angular/router';
import { Home }         from './home/home';
import { Order } from './order/order';
import { AddOrder } from './add-order/add-order';
import { EditOrder } from './edit-order/edit-order';




export const routes: Routes = [
    {path:'Home',component: Home},
    {path:'Order',component: Order},
    {path:'Order/AddOrder',component:AddOrder},
    {path:'Order/edit-order/:id',component:EditOrder}
    

];

