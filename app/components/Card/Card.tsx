"use client";

import React, { memo, useState, useCallback } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card as CardType } from "../../types";
import { BiCommentDetail } from "react-icons/bi";
import { BsThreeDots } from "react-icons/bs";
import { CardActionsMenu } from "./CardActionsMenu";

interface CardProps {
   card: CardType;
   listId: string;
   onClick: () => void;
   onRequestDelete: () => void;
   onRequestClearComments: () => void;
}

export const Card: React.FC<CardProps> = memo(
   ({ card, listId, onClick, onRequestDelete, onRequestClearComments }) => {
      const [showMenu, setShowMenu] = useState(false);

      const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
         id: card.id,
         data: {
            type: "card",
            listId,
            card,
         },
      });

      const style = {
         transform: CSS.Transform.toString(transform),
         transition,
      };

      const handleClick = (e: React.MouseEvent) => {
         if (!isDragging && !showMenu) {
            onClick();
         }
         e.stopPropagation();
      };

      const handleKeyDown = (e: React.KeyboardEvent) => {
         if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick();
         }
      };

      const handleMenuToggle = useCallback((e: React.MouseEvent) => {
         e.stopPropagation();
         e.preventDefault();
         setShowMenu((prev) => !prev);
      }, []);

      const handleCloseMenu = useCallback(() => {
         setShowMenu(false);
      }, []);

      const handleDeleteCard = useCallback(() => {
         setShowMenu(false);
         onRequestDelete();
      }, [onRequestDelete]);

      const handleClearComments = useCallback(() => {
         setShowMenu(false);
         onRequestClearComments();
      }, [onRequestClearComments]);

      return (
         <div
            ref={setNodeRef}
            style={style}
            className={`card ${isDragging ? "card--dragging" : ""}`}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
            aria-label={`Card: ${card.title}`}
         >
            <div className="card__content" {...attributes} {...listeners}>
               <p className="card__title">{card.title}</p>
               <button
                  className="card__actions-btn"
                  onClick={handleMenuToggle}
                  type="button"
                  aria-label="Card actions"
               >
                  <BsThreeDots />
               </button>
            </div>
            {card.comments.length > 0 && (
               <div className="card__meta">
                  <span className="card__comment-count">
                     <BiCommentDetail /> {card.comments.length}
                  </span>
               </div>
            )}
            {showMenu && (
               <CardActionsMenu
                  onClose={handleCloseMenu}
                  onDeleteCard={handleDeleteCard}
                  onClearComments={handleClearComments}
               />
            )}
         </div>
      );
   }
);

Card.displayName = "Card";
