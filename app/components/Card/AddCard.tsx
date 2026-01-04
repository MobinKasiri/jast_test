"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { IoAdd, IoClose } from "react-icons/io5";

interface AddCardProps {
   onAdd: (title: string) => void;
}

export const AddCard: React.FC<AddCardProps> = ({ onAdd }) => {
   const [isAdding, setIsAdding] = useState(false);
   const [title, setTitle] = useState("");
   const textareaRef = useRef<HTMLTextAreaElement>(null);

   useEffect(() => {
      if (isAdding && textareaRef.current) {
         textareaRef.current.focus();
      }
   }, [isAdding]);

   const handleSubmit = useCallback(() => {
      if (title.trim()) {
         onAdd(title.trim());
         setTitle("");
         setIsAdding(false);
      }
   }, [title, onAdd]);

   const handleCancel = useCallback(() => {
      setTitle("");
      setIsAdding(false);
   }, []);

   const handleKeyDown = useCallback(
      (e: React.KeyboardEvent) => {
         if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
         } else if (e.key === "Escape") {
            handleCancel();
         }
      },
      [handleSubmit, handleCancel]
   );

   if (!isAdding) {
      return (
         <button className="add-card__button" onClick={() => setIsAdding(true)} type="button">
            <IoAdd /> Add a card
         </button>
      );
   }

   return (
      <div className="add-card__form">
         <textarea
            ref={textareaRef}
            className="add-card__textarea"
            placeholder="Enter a title for this card..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => {
               if (!title.trim()) {
                  handleCancel();
               }
            }}
         />
         <div className="add-card__actions">
            <button
               className="add-card__submit"
               onClick={handleSubmit}
               disabled={!title.trim()}
               type="button"
            >
               Add Card
            </button>
            <button
               className="add-card__cancel"
               onClick={handleCancel}
               type="button"
               aria-label="Cancel"
            >
               <IoClose />
            </button>
         </div>
      </div>
   );
};
