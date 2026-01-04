"use client";

import React, { useState, useCallback } from "react";
import { Modal } from "./Modal";
import { Card } from "../../types";
import { EditableText } from "../common/EditableText";
import { BiCommentDetail } from "react-icons/bi";
import { FiTrash2 } from "react-icons/fi";

interface CardModalProps {
   isOpen: boolean;
   onClose: () => void;
   card: Card | undefined;
   listId: string;
   onUpdateTitle: (listId: string, cardId: string, title: string) => void;
   onAddComment: (listId: string, cardId: string, text: string) => void;
   onDeleteCard: (listId: string, cardId: string) => void;
   onRequestDeleteCard: (listId: string, cardId: string) => void;
}

export const CardModal: React.FC<CardModalProps> = ({
   isOpen,
   onClose,
   card,
   listId,
   onUpdateTitle,
   onAddComment,
   onRequestDeleteCard,
}) => {
   const [commentText, setCommentText] = useState("");

   const handleAddComment = useCallback(() => {
      if (card && commentText.trim()) {
         onAddComment(listId, card.id, commentText.trim());
         setCommentText("");
      }
   }, [card, listId, commentText, onAddComment]);

   const handleDeleteCard = useCallback(() => {
      if (card) {
         onRequestDeleteCard(listId, card.id);
      }
   }, [card, listId, onRequestDeleteCard]);

   const handleTitleSave = useCallback(
      (newTitle: string) => {
         if (card) {
            onUpdateTitle(listId, card.id, newTitle);
         }
      },
      [card, listId, onUpdateTitle]
   );

   const formatDate = (date: Date): string => {
      return new Date(date).toLocaleDateString("en-US", {
         month: "short",
         day: "numeric",
         year: "numeric",
         hour: "2-digit",
         minute: "2-digit",
      });
   };

   if (!card) return null;

   return (
      <Modal isOpen={isOpen} onClose={onClose} ariaLabel="Card details">
         <div className="card-modal">
            <div className="card-modal__header">
               <EditableText
                  value={card.title}
                  onSave={handleTitleSave}
                  className="card-modal__title"
                  inputClassName="card-modal__title-input"
                  placeholder="Enter card title..."
               />
            </div>

            <div className="card-modal__section">
               <h3 className="card-modal__section-title">
                  <BiCommentDetail /> Comments ({card.comments.length})
               </h3>

               <div className="card-modal__comments">
                  {card.comments.length === 0 ? (
                     <p className="card-modal__no-comments">No comments yet</p>
                  ) : (
                     card.comments.map((comment) => (
                        <div key={comment.id} className="card-modal__comment">
                           <p className="card-modal__comment-text">{comment.text}</p>
                           <span className="card-modal__comment-date">
                              {formatDate(comment.createdAt)}
                           </span>
                        </div>
                     ))
                  )}
               </div>

               <div className="card-modal__add-comment">
                  <textarea
                     className="card-modal__comment-input"
                     placeholder="Write a comment..."
                     value={commentText}
                     onChange={(e) => setCommentText(e.target.value)}
                     onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                           e.preventDefault();
                           handleAddComment();
                        }
                     }}
                  />
                  <button
                     className="card-modal__submit-comment"
                     onClick={handleAddComment}
                     disabled={!commentText.trim()}
                     type="button"
                  >
                     Add Comment
                  </button>
               </div>
            </div>

            <div className="card-modal__actions">
               <button className="card-modal__delete-btn" onClick={handleDeleteCard} type="button">
                  <FiTrash2 /> Delete Card
               </button>
            </div>
         </div>
      </Modal>
   );
};
