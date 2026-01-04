"use client";

import React, { memo, useCallback } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { List as ListType } from "../../types";
import { ListHeader } from "./ListHeader";
import { Card, AddCard } from "../Card";

interface ListProps {
   list: ListType;
   onUpdateTitle: (title: string) => void;
   onDelete: () => void;
   onAddCard: (title: string) => void;
   onCardClick: (cardId: string) => void;
   onRequestDeleteCard: (cardId: string) => void;
   onRequestClearComments: (cardId: string) => void;
   onRequestClearCards: () => void;
}

export const List: React.FC<ListProps> = memo(
   ({
      list,
      onUpdateTitle,
      onDelete,
      onAddCard,
      onCardClick,
      onRequestDeleteCard,
      onRequestClearComments,
      onRequestClearCards,
   }) => {
      const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
         id: list.id,
         data: {
            type: "list",
            list,
         },
      });

      const style = {
         transform: CSS.Transform.toString(transform),
         transition,
      };

      const cardIds = list.cards.map((card) => card.id);

      const handleCardClick = useCallback(
         (cardId: string) => {
            onCardClick(cardId);
         },
         [onCardClick]
      );

      return (
         <div
            ref={setNodeRef}
            style={style}
            className={`list ${isDragging ? "list--dragging" : ""}`}
         >
            <div {...attributes} {...listeners} style={{ cursor: "grab" }}>
               <ListHeader
                  title={list.title}
                  onUpdateTitle={onUpdateTitle}
                  onDelete={onDelete}
                  onRequestClearCards={onRequestClearCards}
               />
            </div>

            <SortableContext items={cardIds} strategy={verticalListSortingStrategy}>
               <div className="list__cards">
                  {list.cards.map((card) => (
                     <Card
                        key={card.id}
                        card={card}
                        listId={list.id}
                        onClick={() => handleCardClick(card.id)}
                        onRequestDelete={() => onRequestDeleteCard(card.id)}
                        onRequestClearComments={() => onRequestClearComments(card.id)}
                     />
                  ))}
               </div>
            </SortableContext>

            <div className="list__footer">
               <AddCard onAdd={onAddCard} />
            </div>
         </div>
      );
   }
);

List.displayName = "List";
