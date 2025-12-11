import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoxComponent } from './components/box/box.component';
import { OptionSelectorComponent } from './components/option-selector/option-selector.component';
import { BoxStore } from './store/box.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, BoxComponent, OptionSelectorComponent],
  providers: [BoxStore],
  template: `
    <div class="container">
      <h1>Box Selection App - SignalStore Version</h1>
      
      <button 
        (click)="clearAllSelections()" 
        class="clear-button">
        Remove All Selections
      </button>

      <div class="boxes-container">
        @for (boxId of boxIds; track boxId) {
          <app-box [boxId]="boxId"></app-box>
        }
      </div>

      <app-option-selector></app-option-selector>
    </div>
  `,
  styles: [`
    .container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    h1 {
      text-align: center;
      margin-bottom: 20px;
    }

    .clear-button {
      display: block;
      margin: 20px auto;
      padding: 10px 20px;
      font-size: 16px;
      cursor: pointer;
      background-color: #dc3545;
      color: white;
      border: none;
      border-radius: 4px;
    }

    .clear-button:hover {
      background-color: #c82333;
    }

    .boxes-container {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 15px;
      margin: 20px 0;
    }

    @media (max-width: 768px) {
      .boxes-container {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  `]
})
export class AppComponent implements OnInit {
  public store = inject(BoxStore);
  boxIds: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  constructor() {}

  ngOnInit(): void {
    // Load initial state from localStorage
    this.store.loadState();
  }

  /**
   * Clears all box selections
   */
  clearAllSelections(): void {
    this.store.clearAll();
  }
}
