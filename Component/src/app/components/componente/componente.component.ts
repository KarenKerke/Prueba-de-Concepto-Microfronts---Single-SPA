import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ButtonGroupModule } from 'primeng/buttongroup';

@Component({
  selector: 'app-componente',
  imports: [ButtonModule, ButtonGroupModule],
  templateUrl: './componente.component.html',
  styleUrl: './componente.component.css',
})
export class ComponenteComponent { }
