import {Component, input, computed, effect, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {BoxStore} from '../../store/box.store';

@Component({
    selector: 'app-box',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './box.component.html',
    styleUrl: './box.component.css',
})

export class BoxComponent {
    public store = inject(BoxStore);
    public boxId = input.required<number>();
    public isActive = computed(() => this.store.isBoxActive(this.boxId()));
    public selectedOption = computed(() => {
        const selectedOptionId = this.store.getBoxSelection(this.boxId());
        return selectedOptionId ? this.store.getOptionById(selectedOptionId) || null : null;
    });

    onBoxClick(): void {
        this.store.selectBox(this.boxId());
    }
}
