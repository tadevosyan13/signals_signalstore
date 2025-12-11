# Box Selection App - SignalStore Version

This is an Angular application that demonstrates component communication using NgRx SignalStore and Angular signals.

## Features

- 10 selectable boxes
- Option selector that appears when a box is clicked
- Auto-advance to next box after selection
- State persistence using localStorage
- SignalStore-based state management

## Technical Implementation

### Architecture
- **State Management**: All state is managed using NgRx `SignalStore`
- **Component Communication**: Components access store signals directly
- **Reactive Updates**: All state updates trigger automatic UI updates through signals

### Key Components

1. **AppComponent**: Main container component
2. **BoxComponent**: Individual box component (receives boxId as signal input)
3. **OptionSelectorComponent**: Displays available options

### SignalStore

The `BoxStore` manages:
- Box selections (Record<boxId, optionId>)
- Active box ID
- Option selector visibility
- Computed signals for derived state
- Methods for state mutations

### Technical Requirements Met

✅ Latest Angular version (19.x)
✅ Standalone components
✅ New control flow (@for, @if)
✅ [style] and [class] instead of ngStyle/ngClass
✅ OnPush change detection
✅ Zoneless architecture
✅ NgRx SignalStore with signals
✅ Signal inputs
✅ Computed signals for derived state
✅ State persists on page refresh

## How to Run on StackBlitz

1. Create a new Angular project on StackBlitz
2. Copy all files maintaining the folder structure
3. Install dependencies (StackBlitz does this automatically)
4. The app will start automatically

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── box/
│   │   │   └── box.component.ts
│   │   └── option-selector/
│   │       └── option-selector.component.ts
│   ├── data/
│   │   └── mock-options.ts
│   ├── models/
│   │   └── types.ts
│   ├── store/
│   │   └── box.store.ts
│   └── app.component.ts
└── main.ts
```

## Usage

1. Click any box to select it
2. Choose an option from the selector
3. The option fills the box and automatically moves to the next box
4. Click "Remove All Selections" to clear all boxes
5. Refresh the page - your selections are preserved!

## Key Differences from RxJS Version

- Uses `signalStore` instead of service with observables
- Components use `computed()` signals instead of subscribing to observables
- Signal inputs instead of regular @Input decorators
- Direct store access in templates
- No need for `async` pipe or manual subscriptions
