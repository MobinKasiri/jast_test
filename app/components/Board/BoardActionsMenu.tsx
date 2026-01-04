"use client";

import React, { useEffect, useRef } from "react";
import { FiTrash2 } from "react-icons/fi";
import { BsTrash } from "react-icons/bs";

interface BoardActionsMenuProps {
   onClose: () => void;
   onDeleteBoard: () => void;
   onClearCards: () => void;
}

export const BoardActionsMenu: React.FC<BoardActionsMenuProps> = ({
   onClose,
   onDeleteBoard,
   onClearCards,
}) => {
   const menuRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
         if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
            onClose();
         }
      };

      const handleEscape = (event: KeyboardEvent) => {
         if (event.key === "Escape") {
            onClose();
         }
      };

      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);

      return () => {
         document.removeEventListener("mousedown", handleClickOutside);
         document.removeEventListener("keydown", handleEscape);
      };
   }, [onClose]);

   const handleDeleteBoard = (e: React.MouseEvent) => {
      e.stopPropagation();
      onDeleteBoard();
   };

   const handleClearCards = (e: React.MouseEvent) => {
      e.stopPropagation();
      onClearCards();
   };

   return (
      <div ref={menuRef} className="board-dropdown">
         <button
            className="board-dropdown__item board-dropdown__item--danger"
            onClick={handleDeleteBoard}
            type="button"
         >
            <FiTrash2 className="board-dropdown__icon" />
            Delete Board
         </button>
         <div className="board-dropdown__divider" />
         <button
            className="board-dropdown__item board-dropdown__item--danger"
            onClick={handleClearCards}
            type="button"
         >
            <BsTrash className="board-dropdown__icon" />
            Delete All Cards
         </button>
      </div>
   );
};
