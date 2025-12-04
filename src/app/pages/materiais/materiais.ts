import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-materiais',
  standalone: true,
  imports: [RouterLink],  
  templateUrl: './materiais.html',
  styleUrls: ['./materiais.scss']
})
export class MateriaisComponent {}
