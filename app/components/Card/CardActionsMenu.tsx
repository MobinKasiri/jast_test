"use client";

import React, { useEffect, useRef } from "react";
import { FiTrash2 } from "react-icons/fi";
import { BsTrash } from "react-icons/bs";

interface CardActionsMenuProps {
   onClose: () => void;
   onDeleteCard: () => void;
   onClearComments: () => void;
}

export const CardActionsMenu: React.FC<CardActionsMenuProps> = ({
   onClose,
   onDeleteCard,
   onClearComments,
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

   const handleDeleteCard = (e: React.MouseEvent) => {
      e.stopPropagation();
      onDeleteCard();
   };

   const handleClearComments = (e: React.MouseEvent) => {
      e.stopPropagation();
      onClearComments();
   };

   return (
      <div ref={menuRef} className="card-dropdown">
         <button
            className="card-dropdown__item card-dropdown__item--danger"
            onClick={handleDeleteCard}
            type="button"
         >
            <FiTrash2 className="card-dropdown__icon" />
            Delete Card
         </button>
         <div className="card-dropdown__divider" />
         <button
            className="card-dropdown__item card-dropdown__item--danger"
            onClick={handleClearComments}
            type="button"
         >
            <BsTrash className="card-dropdown__icon" />
            Delete All Comments
         </button>
      </div>
   );
};
