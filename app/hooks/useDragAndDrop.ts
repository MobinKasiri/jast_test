"use client";

import { useCallback } from "react";
import { DragEndEvent, DragOverEvent, DragStartEvent, UniqueIdentifier } from "@dnd-kit/core";
import { List } from "../types";

interface UseDragAndDropProps {
   lists: List[];
   reorderLists: (activeId: string, overId: string) => void;
   reorderCards: (
      activeCardId: string,
      overCardId: string,
      activeListId: string,
      overListId: string
   ) => void;
   moveCardToList: (cardId: string, fromListId: string, toListId: string) => void;
}

interface DragData {
   type: "list" | "card";
   listId?: string;
}

interface UseDragAndDropReturn {
   handleDragStart: (event: DragStartEvent) => void;
   handleDragOver: (event: DragOverEvent) => void;
   handleDragEnd: (event: DragEndEvent) => void;
   findListIdByCardId: (cardId: UniqueIdentifier) => string | undefined;
}

export const useDragAndDrop = ({
   lists,
   reorderLists,
   reorderCards,
   moveCardToList,
}: UseDragAndDropProps): UseDragAndDropReturn => {
   const findListIdByCardId = useCallback(
      (cardId: UniqueIdentifier): string | undefined => {
         for (const list of lists) {
            const card = list.cards.find((c) => c.id === cardId);
            if (card) return list.id;
         }
         return undefined;
      },
      [lists]
   );

   const handleDragStart = useCallback(() => {
      // Can be used for visual feedback
   }, []);

   const handleDragOver = useCallback(
      (event: DragOverEvent) => {
         const { active, over } = event;
         if (!over) return;

         const activeData = active.data.current as DragData | undefined;
         const overData = over.data.current as DragData | undefined;

         if (activeData?.type !== "card") return;

         const activeListId = activeData.listId;
         const overListId =
            overData?.listId || (overData?.type === "list" ? String(over.id) : undefined);

         if (!activeListId || !overListId || activeListId === overListId) return;

         const isOverList = overData?.type === "list";

         if (isOverList) {
            moveCardToList(String(active.id), activeListId, overListId);
         }
      },
      [moveCardToList]
   );

   const handleDragEnd = useCallback(
      (event: DragEndEvent) => {
         const { active, over } = event;
         if (!over || active.id === over.id) return;

         const activeData = active.data.current as DragData | undefined;
         const overData = over.data.current as DragData | undefined;

         if (activeData?.type === "list" && overData?.type === "list") {
            reorderLists(String(active.id), String(over.id));
            return;
         }

         if (activeData?.type === "card") {
            const activeListId = activeData.listId;
            const overListId = overData?.listId || findListIdByCardId(over.id);

            if (activeListId && overListId) {
               reorderCards(String(active.id), String(over.id), activeListId, overListId);
            }
         }
      },
      [reorderLists, reorderCards, findListIdByCardId]
   );

   return {
      handleDragStart,
      handleDragOver,
      handleDragEnd,
      findListIdByCardId,
   };
};
