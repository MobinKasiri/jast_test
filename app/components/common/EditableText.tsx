"use client";

import React, { useState, useRef, useEffect, useCallback, KeyboardEvent } from "react";

interface EditableTextProps {
   value: string;
   onSave: (value: string) => void;
   className?: string;
   inputClassName?: string;
   placeholder?: string;
   multiline?: boolean;
   maxLength?: number;
}

export const EditableText: React.FC<EditableTextProps> = ({
   value,
   onSave,
   className = "",
   inputClassName = "",
   placeholder = "Enter text...",
   multiline = false,
   maxLength = 500,
}) => {
   const [isEditing, setIsEditing] = useState(false);
   const [editValue, setEditValue] = useState(value);
   const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

   useEffect(() => {
      if (isEditing && inputRef.current) {
         inputRef.current.focus();
         inputRef.current.select();
      }
   }, [isEditing]);

   useEffect(() => {
      setEditValue(value);
   }, [value]);

   const handleSave = useCallback(() => {
      const trimmedValue = editValue.trim();
      if (trimmedValue && trimmedValue !== value) {
         onSave(trimmedValue);
      } else {
         setEditValue(value);
      }
      setIsEditing(false);
   }, [editValue, value, onSave]);

   const handleCancel = useCallback(() => {
      setEditValue(value);
      setIsEditing(false);
   }, [value]);

   const handleKeyDown = useCallback(
      (e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
         if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSave();
         } else if (e.key === "Escape") {
            handleCancel();
         }
      },
      [handleSave, handleCancel]
   );

   const handleClick = useCallback(() => {
      setIsEditing(true);
   }, []);

   if (isEditing) {
      const InputComponent = multiline ? "textarea" : "input";
      return (
         <InputComponent
            ref={inputRef as React.RefObject<HTMLInputElement & HTMLTextAreaElement>}
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className={inputClassName}
            placeholder={placeholder}
            maxLength={maxLength}
            rows={multiline ? 3 : undefined}
         />
      );
   }

   return (
      <div
         className={`editable-text__display ${className}`}
         onClick={handleClick}
         role="button"
         tabIndex={0}
         onKeyDown={(e) => e.key === "Enter" && handleClick()}
      >
         {value || placeholder}
      </div>
   );
};
