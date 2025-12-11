import {Component, computed, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {BoxStore} from '../../store/box.store';
import {Option} from '../../models/types';

@Component({
    selector: 'app-option-selector',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './option.selector.component.html',
    styleUrls: ['./option.selector.component.css'],
})
export class OptionSelectorComponent {
    selectedOptionId = computed(() => this.store.activeBoxSelectedOptionId());
    public store = inject(BoxStore);

    onOptionClick(option: Option): void {
        const activeBoxId = this.store.activeBoxId();
        if (activeBoxId !== null) {
            this.store.selectOption(activeBoxId, option.id);
        }
    }
}
