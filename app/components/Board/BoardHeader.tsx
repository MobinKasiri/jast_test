"use client";

import React, { memo } from "react";
import { EditableText } from "../common/EditableText";
import { useBoard } from "@/app/hooks/useBoard";

export const BoardHeader: React.FC = memo(() => {
   const { board, updateBoardTitle } = useBoard();

   return (
      <header className="board__header">
         <EditableText
            value={board.title}
            onSave={updateBoardTitle}
            className="board__title"
            inputClassName="board__title-input"
            placeholder="Enter board title..."
         />
      </header>
   );
});

BoardHeader.displayName = "BoardHeader";
