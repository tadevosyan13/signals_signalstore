import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoxComponent } from './components/box/box.component';
import { OptionSelectorComponent } from './components/option-selector/option.selector.component';
import { BoxStore } from './store/box.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, BoxComponent, OptionSelectorComponent],
  providers: [BoxStore],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})

export class AppComponent implements OnInit {
  public store = inject(BoxStore);
  boxIds: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  constructor() {}

  ngOnInit(): void {
    this.store.loadState();
  }

  clearAllSelections(): void {
    this.store.clearAll();
  }
}
