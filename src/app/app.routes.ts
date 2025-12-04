import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { MateriaisComponent } from './pages/materiais/materiais';
import { FornecedoresComponent } from './pages/fornecedores/fornecedores';
import { NotificacoesComponent } from './pages/notificacoes/notificacoes';
import { MetalComponent } from './pages/metal/metal';
import { MdfComponent } from './pages/mdf/mdf';
import { MadeiraComponent } from './pages/madeira/madeira';
import { MetalDetalheComponent } from './pages/metal-detalhe/metal-detalhe';
import { MdfDetalheComponent } from './pages/mdf-detalhe/mdf-detalhe';
import { MadeiraDetalheComponent } from './pages/madeira-detalhe/madeira-detalhe';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'materiais', component: MateriaisComponent },
  { path: 'fornecedores', component: FornecedoresComponent },
  { path: 'notificacoes', component: NotificacoesComponent },
  { path: 'metal', component: MetalComponent },
  { path: 'metal/detalhe', component: MetalDetalheComponent },
  { path: 'mdf', component: MdfComponent },
  { path: 'mdf/detalhe', component: MdfDetalheComponent },
  { path: 'madeira', component: MadeiraComponent },
  { path: 'madeira-detalhe', component: MadeiraDetalheComponent },
];











// import { Routes } from '@angular/router';
// import { HomeComponent } from './home/home';
// import { MateriaisComponent } from './pages/materiais/materiais';
// import { FornecedoresComponent } from './pages/fornecedores/fornecedores';
// import { NotificacoesComponent } from './pages/notificacoes/notificacoes';

// export const routes: Routes = [
//   { path: '', component: HomeComponent },
//   { path: 'materiais', component: MateriaisComponent },
//   { path: 'fornecedores', component: FornecedoresComponent },
//   { path: 'notificacoes', component: NotificacoesComponent }
// ];





// export const routes: Routes = [
//   { path: '', component: HomeComponent },
//   { path: 'materiais', component: MateriaisComponent },
//   { path: 'fornecedores', component: FornecedoresComponent }
// ];




// import { Routes } from '@angular/router';
// import { HomeComponent } from './home/home';

// export const routes: Routes = [
//   { path: '', component: HomeComponent }
// ];

