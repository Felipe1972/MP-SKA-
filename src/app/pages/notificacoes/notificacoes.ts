import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-notificacoes',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './notificacoes.html',
  styleUrls: ['./notificacoes.scss']
})
export class NotificacoesComponent {}
