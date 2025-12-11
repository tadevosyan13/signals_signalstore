export interface Option {
  id: number;
  name: string;
  value: string;
  imageUrl: string;
  calories: number;
}

export interface BoxState {
  selections: Record<number, number | null>;
  activeBoxId: number | null;
  isOptionSelectorVisible: boolean;
}
