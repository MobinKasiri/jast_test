"use client";

import React, { useEffect, useCallback, useState } from "react";
import { IoClose, IoWarning } from "react-icons/io5";

interface ConfirmModalProps {
   isOpen: boolean;
   onClose: () => void;
   onConfirm: () => void;
   title: string;
   description: string;
   confirmText?: string;
   cancelText?: string;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
   isOpen,
   onClose,
   onConfirm,
   title,
   description,
   confirmText = "Confirm",
   cancelText = "Cancel",
}) => {
   const [isClosing, setIsClosing] = useState(false);
   const [shouldRender, setShouldRender] = useState(false);

   useEffect(() => {
      if (isOpen) {
         setShouldRender(true);
         setIsClosing(false);
      }
   }, [isOpen]);

   const handleClose = useCallback(() => {
      setIsClosing(true);
      setTimeout(() => {
         setShouldRender(false);
         setIsClosing(false);
         onClose();
      }, 150);
   }, [onClose]);

   const handleConfirm = useCallback(() => {
      setIsClosing(true);
      setTimeout(() => {
         setShouldRender(false);
         setIsClosing(false);
         onConfirm();
      }, 150);
   }, [onConfirm]);

   const handleKeyDown = useCallback(
      (e: KeyboardEvent) => {
         if (e.key === "Escape") {
            handleClose();
         }
      },
      [handleClose]
   );

   const handleOverlayClick = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
         if (e.target === e.currentTarget) {
            handleClose();
         }
      },
      [handleClose]
   );

   useEffect(() => {
      if (shouldRender) {
         document.addEventListener("keydown", handleKeyDown);
         document.body.style.overflow = "hidden";
      }

      return () => {
         document.removeEventListener("keydown", handleKeyDown);
         document.body.style.overflow = "unset";
      };
   }, [shouldRender, handleKeyDown]);

   if (!shouldRender) return null;

   return (
      <div
         className={`modal__overlay ${isClosing ? "modal__overlay--closing" : ""}`}
         onClick={handleOverlayClick}
         role="dialog"
         aria-modal="true"
         aria-label="Confirmation dialog"
      >
         <div className="modal__container" style={{ maxWidth: "400px" }}>
            <button
               className="modal__close"
               onClick={handleClose}
               aria-label="Close modal"
               type="button"
            >
               <IoClose />
            </button>
            <div className="modal__content">
               <div className="confirm-modal">
                  <div className="confirm-modal__icon">
                     <IoWarning />
                  </div>
                  <h2 className="confirm-modal__title">{title}</h2>
                  <p className="confirm-modal__description">{description}</p>
                  <div className="confirm-modal__actions">
                     <button
                        className="confirm-modal__cancel-btn"
                        onClick={handleClose}
                        type="button"
                     >
                        {cancelText}
                     </button>
                     <button
                        className="confirm-modal__confirm-btn"
                        onClick={handleConfirm}
                        type="button"
                     >
                        {confirmText}
                     </button>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};
