"use client";

import React, { memo, useCallback, useState } from "react";
import { BsThreeDots } from "react-icons/bs";
import { EditableText } from "../common/EditableText";
import { BoardActionsMenu } from "../Board";

interface ListHeaderProps {
   title: string;
   onUpdateTitle: (title: string) => void;
   onDelete: () => void;
   onRequestClearCards: () => void;
}

export const ListHeader: React.FC<ListHeaderProps> = memo(
   ({ title, onUpdateTitle, onDelete, onRequestClearCards }) => {
      const [showMenu, setShowMenu] = useState(false);

      const handleMenuToggle = useCallback(() => {
         setShowMenu((prev: boolean) => !prev);
      }, []);

      return (
         <div className="list__header">
            <EditableText
               value={title}
               onSave={onUpdateTitle}
               className="list__title"
               inputClassName="list__title-input"
               placeholder="Enter list title..."
            />
            <button
               className="list__delete-btn"
               onClick={handleMenuToggle}
               type="button"
               aria-label="Delete list"
            >
               <BsThreeDots />
            </button>

            {showMenu && (
               <BoardActionsMenu
                  onClose={handleMenuToggle}
                  onDeleteBoard={onDelete}
                  onClearCards={onRequestClearCards}
               />
            )}
         </div>
      );
   }
);

ListHeader.displayName = "ListHeader";
