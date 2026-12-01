import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-savings-goals',
  styleUrl: './savings-goals.scss',
  templateUrl: './savings-goals.html',

  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SavingsGoals implements OnInit{
 ngOnInit(): void {
  if (!customElements.get('savings-goals')) {
    const script = document.createElement('script');

    script.src = 'microfrontends/savings-goals.js';

    script.onload = () => {
      console.log('Microfrontend Vue cargado');
    };

    script.onerror = (error) => {
      console.error('Error cargando el microfrontend', error);
    };

    document.head.appendChild(script);
  }
}
}
