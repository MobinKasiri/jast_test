"use client";

import {
   DndContext,
   DragOverlay,
   DragStartEvent,
   PointerSensor,
   closestCenter,
   useSensor,
   useSensors,
} from "@dnd-kit/core";
import { SortableContext, horizontalListSortingStrategy } from "@dnd-kit/sortable";
import React, { useCallback, useState } from "react";
import { BiCommentDetail } from "react-icons/bi";
import { useBoard, useDragAndDrop, useModal } from "../../hooks";
import { Card as CardType, ConfirmModalState, List as ListType } from "../../types";
import { AddList, List } from "../List";
import { CardModal, ConfirmModal } from "../Modal";

interface PendingAction {
   type: "deleteCard" | "clearComments" | "deleteList" | "clearCards";
   listId: string;
   cardId?: string;
}

export const Board: React.FC = () => {
   const {
      board,
      addList,
      deleteList,
      updateListTitle,
      addCard,
      updateCardTitle,
      deleteCard,
      clearCardComments,
      addComment,
      getCard,
      reorderLists,
      reorderCards,
      moveCardToList,
      clearListCards,
   } = useBoard();

   const { modalState, openModal, closeModal } = useModal();
   const [activeCard, setActiveCard] = useState<CardType | null>(null);
   const [activeList, setActiveList] = useState<ListType | null>(null);
   const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
   const [confirmModal, setConfirmModal] = useState<ConfirmModalState>({
      isOpen: false,
      title: "",
      description: "",
      confirmText: "Confirm",
      onConfirm: null,
   });

   const { handleDragStart, handleDragOver, handleDragEnd } = useDragAndDrop({
      lists: board.lists,
      reorderLists,
      reorderCards,
      moveCardToList,
   });

   const sensors = useSensors(
      useSensor(PointerSensor, {
         activationConstraint: {
            distance: 5,
         },
      })
   );

   const handleDragStartWithOverlay = useCallback(
      (event: DragStartEvent) => {
         const { active } = event;
         const activeData = active.data.current;

         if (activeData?.type === "card") {
            setActiveCard(activeData.card);
            setActiveList(null);
         } else if (activeData?.type === "list") {
            setActiveList(activeData.list);
            setActiveCard(null);
         }

         handleDragStart(event);
      },
      [handleDragStart]
   );

   const handleDragEndWithCleanup = useCallback(
      (event: Parameters<typeof handleDragEnd>[0]) => {
         setActiveCard(null);
         setActiveList(null);
         handleDragEnd(event);
      },
      [handleDragEnd]
   );

   const handleCardClick = useCallback(
      (listId: string, cardId: string) => {
         openModal(cardId, listId);
      },
      [openModal]
   );

   const closeConfirmModal = useCallback(() => {
      setConfirmModal({
         isOpen: false,
         title: "",
         description: "",
         confirmText: "Confirm",
         onConfirm: null,
      });
      setPendingAction(null);
   }, []);

   const handleConfirmAction = useCallback(() => {
      if (pendingAction) {
         switch (pendingAction.type) {
            case "deleteCard":
               if (pendingAction.cardId) {
                  deleteCard(pendingAction.listId, pendingAction.cardId);
                  if (modalState.isOpen && modalState.cardId === pendingAction.cardId) {
                     closeModal();
                  }
               }
               break;
            case "clearComments":
               if (pendingAction.cardId) {
                  clearCardComments(pendingAction.listId, pendingAction.cardId);
               }
               break;
            case "deleteList":
               deleteList(pendingAction.listId);
               break;
            case "clearCards":
               clearListCards(pendingAction.listId);
               if (modalState.isOpen && modalState.listId === pendingAction.listId) {
                  closeModal();
               }
               break;
         }
      }
      closeConfirmModal();
   }, [
      pendingAction,
      deleteCard,
      clearCardComments,
      deleteList,
      modalState,
      closeModal,
      closeConfirmModal,
   ]);

   const requestDeleteCard = useCallback((listId: string, cardId: string) => {
      setPendingAction({ type: "deleteCard", listId, cardId });
      setConfirmModal({
         isOpen: true,
         title: "Delete Card",
         description: "Are you sure you want to delete this card? This action cannot be undone.",
         confirmText: "Delete",
         onConfirm: null,
      });
   }, []);

   const requestClearComments = useCallback((listId: string, cardId: string) => {
      setPendingAction({ type: "clearComments", listId, cardId });
      setConfirmModal({
         isOpen: true,
         title: "Delete All Comments",
         description:
            "Are you sure you want to delete all comments from this card? This action cannot be undone.",
         confirmText: "Delete All",
         onConfirm: null,
      });
   }, []);

   const requestDeleteList = useCallback((listId: string) => {
      setPendingAction({ type: "deleteList", listId });
      setConfirmModal({
         isOpen: true,
         title: "Delete List",
         description:
            "Are you sure you want to delete this list and all its cards? This action cannot be undone.",
         confirmText: "Delete",
         onConfirm: null,
      });
   }, []);

   const requestClearCards = useCallback((listId: string) => {
      setPendingAction({ type: "clearCards", listId });
      setConfirmModal({
         isOpen: true,
         title: "Delete All Cards",
         description:
            "Are you sure you want to delete all cards from this list? This action cannot be undone.",
         confirmText: "Delete All",
         onConfirm: null,
      });
   }, []);

   const selectedCard =
      modalState.cardId && modalState.listId
         ? getCard(modalState.listId, modalState.cardId)
         : undefined;

   const listIds = board.lists.map((list) => list.id);

   return (
      <div className="board">
         <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStartWithOverlay}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEndWithCleanup}
         >
            <SortableContext items={listIds} strategy={horizontalListSortingStrategy}>
               <div className="board__content">
                  {board.lists.map((list) => (
                     <List
                        key={list.id}
                        list={list}
                        onUpdateTitle={(title) => updateListTitle(list.id, title)}
                        onDelete={() => requestDeleteList(list.id)}
                        onAddCard={(title) => addCard(list.id, title)}
                        onCardClick={(cardId) => handleCardClick(list.id, cardId)}
                        onRequestDeleteCard={(cardId) => requestDeleteCard(list.id, cardId)}
                        onRequestClearComments={(cardId) => requestClearComments(list.id, cardId)}
                        onRequestClearCards={() => requestClearCards(list.id)}
                     />
                  ))}
                  <AddList onAdd={addList} />
               </div>
            </SortableContext>

            <DragOverlay>
               {activeCard && (
                  <div className="card card--dragging">
                     <div className="card__content">
                        <p className="card__title">{activeCard.title}</p>
                     </div>
                     {activeCard.comments.length > 0 && (
                        <div className="card__meta">
                           <span className="card__comment-count">
                              <BiCommentDetail /> {activeCard.comments.length}
                           </span>
                        </div>
                     )}
                  </div>
               )}
               {activeList && (
                  <div className="list list--dragging">
                     <div className="list__header">
                        <div className="list__title">{activeList.title}</div>
                     </div>
                     <div className="list__cards">
                        {activeList.cards.map((card) => (
                           <div key={card.id} className="card">
                              <div className="card__content">
                                 <p className="card__title">{card.title}</p>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               )}
            </DragOverlay>
         </DndContext>

         <CardModal
            isOpen={modalState.isOpen}
            onClose={closeModal}
            card={selectedCard}
            listId={modalState.listId || ""}
            onUpdateTitle={updateCardTitle}
            onAddComment={addComment}
            onDeleteCard={deleteCard}
            onRequestDeleteCard={requestDeleteCard}
         />

         <ConfirmModal
            isOpen={confirmModal.isOpen}
            onClose={closeConfirmModal}
            onConfirm={handleConfirmAction}
            title={confirmModal.title}
            description={confirmModal.description}
            confirmText={confirmModal.confirmText}
            cancelText="Cancel"
         />
      </div>
   );
};
