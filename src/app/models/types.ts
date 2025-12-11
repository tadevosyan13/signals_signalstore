export interface Option {
  id: number;
  name: string;
  value: string;
  imageUrl: string;
}

export interface BoxState {
  selections: Record<number, number | null>;
  activeBoxId: number | null;
  isOptionSelectorVisible: boolean;
}
