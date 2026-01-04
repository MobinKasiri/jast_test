// File: src/hooks/useBoard.ts
"use client";

import { useState, useCallback } from "react";
import { Board, Card, Comment, List } from "../types";
import { generateId } from "../utils/idGenerator";
import { createInitialBoard } from "../utils/initialData";

interface UseBoardReturn {
   board: Board;
   updateBoardTitle: (title: string) => void;
   addList: (title: string) => void;
   deleteList: (listId: string) => void;
   updateListTitle: (listId: string, title: string) => void;
   addCard: (listId: string, title: string) => void;
   updateCardTitle: (listId: string, cardId: string, title: string) => void;
   deleteCard: (listId: string, cardId: string) => void;
   clearCardComments: (listId: string, cardId: string) => void;
   addComment: (listId: string, cardId: string, text: string) => void;
   getCard: (listId: string, cardId: string) => Card | undefined;
   reorderLists: (activeId: string, overId: string) => void;
   reorderCards: (
      activeCardId: string,
      overCardId: string,
      activeListId: string,
      overListId: string
   ) => void;
   moveCardToList: (cardId: string, fromListId: string, toListId: string) => void;
   clearListCards: (listId: string) => void;
}

export const useBoard = (): UseBoardReturn => {
   const [board, setBoard] = useState<Board>(() => createInitialBoard());

   const updateBoardTitle = useCallback((title: string) => {
      setBoard((prev) => ({ ...prev, title }));
   }, []);

   const addList = useCallback((title: string) => {
      const newList: List = {
         id: generateId(),
         title,
         cards: [],
      };
      setBoard((prev) => ({
         ...prev,
         lists: [...prev.lists, newList],
      }));
   }, []);

   const deleteList = useCallback((listId: string) => {
      setBoard((prev) => ({
         ...prev,
         lists: prev.lists.filter((list) => list.id !== listId),
      }));
   }, []);

   const updateListTitle = useCallback((listId: string, title: string) => {
      setBoard((prev) => ({
         ...prev,
         lists: prev.lists.map((list) => (list.id === listId ? { ...list, title } : list)),
      }));
   }, []);

   const addCard = useCallback((listId: string, title: string) => {
      const newCard: Card = {
         id: generateId(),
         title,
         comments: [],
      };
      setBoard((prev) => ({
         ...prev,
         lists: prev.lists.map((list) =>
            list.id === listId ? { ...list, cards: [...list.cards, newCard] } : list
         ),
      }));
   }, []);

   const updateCardTitle = useCallback((listId: string, cardId: string, title: string) => {
      setBoard((prev) => ({
         ...prev,
         lists: prev.lists.map((list) =>
            list.id === listId
               ? {
                    ...list,
                    cards: list.cards.map((card) =>
                       card.id === cardId ? { ...card, title } : card
                    ),
                 }
               : list
         ),
      }));
   }, []);

   const deleteCard = useCallback((listId: string, cardId: string) => {
      setBoard((prev) => ({
         ...prev,
         lists: prev.lists.map((list) =>
            list.id === listId
               ? { ...list, cards: list.cards.filter((card) => card.id !== cardId) }
               : list
         ),
      }));
   }, []);

   const clearCardComments = useCallback((listId: string, cardId: string) => {
      setBoard((prev) => ({
         ...prev,
         lists: prev.lists.map((list) =>
            list.id === listId
               ? {
                    ...list,
                    cards: list.cards.map((card) =>
                       card.id === cardId ? { ...card, comments: [] } : card
                    ),
                 }
               : list
         ),
      }));
   }, []);

   const addComment = useCallback((listId: string, cardId: string, text: string) => {
      const newComment: Comment = {
         id: generateId(),
         text,
         createdAt: new Date(),
      };
      setBoard((prev) => ({
         ...prev,
         lists: prev.lists.map((list) =>
            list.id === listId
               ? {
                    ...list,
                    cards: list.cards.map((card) =>
                       card.id === cardId
                          ? { ...card, comments: [...card.comments, newComment] }
                          : card
                    ),
                 }
               : list
         ),
      }));
   }, []);

   const getCard = useCallback(
      (listId: string, cardId: string): Card | undefined => {
         const list = board.lists.find((l) => l.id === listId);
         return list?.cards.find((c) => c.id === cardId);
      },
      [board.lists]
   );

   const reorderLists = useCallback((activeId: string, overId: string) => {
      setBoard((prev) => {
         const oldIndex = prev.lists.findIndex((list) => list.id === activeId);
         const newIndex = prev.lists.findIndex((list) => list.id === overId);

         if (oldIndex === -1 || newIndex === -1) return prev;

         const newLists = [...prev.lists];
         const [movedList] = newLists.splice(oldIndex, 1);
         newLists.splice(newIndex, 0, movedList);

         return { ...prev, lists: newLists };
      });
   }, []);

   const reorderCards = useCallback(
      (activeCardId: string, overCardId: string, activeListId: string, overListId: string) => {
         setBoard((prev) => {
            const newLists = [...prev.lists];

            const sourceListIndex = newLists.findIndex((list) => list.id === activeListId);
            const destListIndex = newLists.findIndex((list) => list.id === overListId);

            if (sourceListIndex === -1 || destListIndex === -1) return prev;

            const sourceList = { ...newLists[sourceListIndex] };
            const destList = { ...newLists[destListIndex] };

            const sourceCards = [...sourceList.cards];
            const cardIndex = sourceCards.findIndex((card) => card.id === activeCardId);

            if (cardIndex === -1) return prev;

            const [movedCard] = sourceCards.splice(cardIndex, 1);

            if (activeListId === overListId) {
               const overIndex = sourceCards.findIndex((card) => card.id === overCardId);
               const insertIndex = overIndex === -1 ? sourceCards.length : overIndex;
               sourceCards.splice(insertIndex, 0, movedCard);
               sourceList.cards = sourceCards;
               newLists[sourceListIndex] = sourceList;
            } else {
               sourceList.cards = sourceCards;
               newLists[sourceListIndex] = sourceList;

               const destCards = [...destList.cards];
               const overIndex = destCards.findIndex((card) => card.id === overCardId);
               const insertIndex = overIndex === -1 ? destCards.length : overIndex;
               destCards.splice(insertIndex, 0, movedCard);
               destList.cards = destCards;
               newLists[destListIndex] = destList;
            }

            return { ...prev, lists: newLists };
         });
      },
      []
   );

   const moveCardToList = useCallback((cardId: string, fromListId: string, toListId: string) => {
      setBoard((prev) => {
         const newLists = [...prev.lists];

         const sourceListIndex = newLists.findIndex((list) => list.id === fromListId);
         const destListIndex = newLists.findIndex((list) => list.id === toListId);

         if (sourceListIndex === -1 || destListIndex === -1) return prev;

         const sourceList = { ...newLists[sourceListIndex] };
         const destList = { ...newLists[destListIndex] };

         const sourceCards = [...sourceList.cards];
         const cardIndex = sourceCards.findIndex((card) => card.id === cardId);

         if (cardIndex === -1) return prev;

         const [movedCard] = sourceCards.splice(cardIndex, 1);
         sourceList.cards = sourceCards;
         newLists[sourceListIndex] = sourceList;

         destList.cards = [...destList.cards, movedCard];
         newLists[destListIndex] = destList;

         return { ...prev, lists: newLists };
      });
   }, []);

   const clearListCards = useCallback((listId: string) => {
      setBoard((prev) => ({
         ...prev,
         lists: prev.lists.map((list) => (list.id === listId ? { ...list, cards: [] } : list)),
      }));
   }, []);

   return {
      board,
      updateBoardTitle,
      addList,
      deleteList,
      updateListTitle,
      addCard,
      updateCardTitle,
      deleteCard,
      clearCardComments,
      addComment,
      getCard,
      reorderLists,
      reorderCards,
      moveCardToList,
      clearListCards,
   };
};
