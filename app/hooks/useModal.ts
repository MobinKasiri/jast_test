"use client";

import { useState, useCallback } from "react";
import { ModalState } from "../types";

interface UseModalReturn {
   modalState: ModalState;
   openModal: (cardId: string, listId: string) => void;
   closeModal: () => void;
}

export const useModal = (): UseModalReturn => {
   const [modalState, setModalState] = useState<ModalState>({
      isOpen: false,
      cardId: null,
      listId: null,
   });

   const openModal = useCallback((cardId: string, listId: string) => {
      setModalState({
         isOpen: true,
         cardId,
         listId,
      });
   }, []);

   const closeModal = useCallback(() => {
      setModalState({
         isOpen: false,
         cardId: null,
         listId: null,
      });
   }, []);

   return {
      modalState,
      openModal,
      closeModal,
   };
};
