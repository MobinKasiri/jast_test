"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { IoAdd, IoClose } from "react-icons/io5";

interface AddListProps {
   onAdd: (title: string) => void;
}

export const AddList: React.FC<AddListProps> = ({ onAdd }) => {
   const [isAdding, setIsAdding] = useState(false);
   const [title, setTitle] = useState("");
   const inputRef = useRef<HTMLInputElement>(null);

   useEffect(() => {
      if (isAdding && inputRef.current) {
         inputRef.current.focus();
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
         if (e.key === "Enter") {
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
         <div className="add-list">
            <button className="add-list__button" onClick={() => setIsAdding(true)} type="button">
               <IoAdd /> Add another list
            </button>
         </div>
      );
   }

   return (
      <div className="add-list">
         <div className="add-list__form">
            <input
               ref={inputRef}
               type="text"
               className="add-list__input"
               placeholder="Enter list title..."
               value={title}
               onChange={(e) => setTitle(e.target.value)}
               onKeyDown={handleKeyDown}
               onBlur={() => {
                  if (!title.trim()) {
                     handleCancel();
                  }
               }}
            />
            <div className="add-list__actions">
               <button
                  className="add-list__submit"
                  onClick={handleSubmit}
                  disabled={!title.trim()}
                  type="button"
               >
                  Add List
               </button>
               <button
                  className="add-list__cancel"
                  onClick={handleCancel}
                  type="button"
                  aria-label="Cancel"
               >
                  <IoClose />
               </button>
            </div>
         </div>
      </div>
   );
};
