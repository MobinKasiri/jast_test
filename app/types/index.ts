export interface Comment {
   id: string;
   text: string;
   createdAt: Date;
}

export interface Card {
   id: string;
   title: string;
   comments: Comment[];
}

export interface List {
   id: string;
   title: string;
   cards: Card[];
}

export interface Board {
   id: string;
   title: string;
   lists: List[];
}

export interface DragItem {
   id: string;
   type: "list" | "card";
   listId?: string;
}

export interface ModalState {
   isOpen: boolean;
   cardId: string | null;
   listId: string | null;
}

export interface ConfirmModalState {
   isOpen: boolean;
   title: string;
   description: string;
   confirmText: string;
   onConfirm: (() => void) | null;
}
