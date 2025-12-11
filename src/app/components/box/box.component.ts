import {Component, input, computed, effect, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {BoxStore} from '../../store/box.store';

@Component({
    selector: 'app-box',
    standalone: true,
    imports: [CommonModule],
    template: `
        <div
                class="box"
                [class.active]="isActive()"
                [class.has-selection]="selectedOption() !== null"
                (click)="onBoxClick()">

            @if (selectedOption(); as option) {
                <div class="selected-content">
                    <div class="emoji">{{ option.imageUrl }}</div>
                    <div class="name">{{ option.name }}</div>
                    <div class="value">{{ option.value }}</div>
                </div>
            } @else {
                <div class="empty-box">
                    <span>Box {{ boxId() }}</span>
                </div>
            }
        </div>
    `,
    styles: [`
        .box {
            border: 2px solid #ccc;
            border-radius: 8px;
            padding: 20px;
            min-height: 120px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            background-color: #fff;
        }

        .box:hover {
            border-color: #007bff;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .box.active {
            border-color: #007bff;
            border-width: 3px;
            box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.25);
        }

        .box.has-selection {
            background-color: #f8f9fa;
        }

        .empty-box {
            color: #999;
            font-size: 14px;
            text-align: center;
        }

        .selected-content {
            text-align: center;
            width: 100%;
        }

        .emoji {
            font-size: 40px;
            margin-bottom: 8px;
        }

        .name {
            font-weight: bold;
            font-size: 14px;
            margin-bottom: 4px;
            color: #333;
        }

        .value {
            font-size: 12px;
            color: #666;
        }
    `]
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
