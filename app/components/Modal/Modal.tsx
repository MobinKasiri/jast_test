"use client";

import React, { useEffect, useCallback, ReactNode, useState } from "react";
import { IoClose } from "react-icons/io5";

interface ModalProps {
   isOpen: boolean;
   onClose: () => void;
   children: ReactNode;
   ariaLabel?: string;
}

export const Modal: React.FC<ModalProps> = ({
   isOpen,
   onClose,
   children,
   ariaLabel = "Modal dialog",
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
         aria-label={ariaLabel}
      >
         <div className="modal__container">
            <button
               className="modal__close"
               onClick={handleClose}
               aria-label="Close modal"
               type="button"
            >
               <IoClose />
            </button>
            <div className="modal__content">{children}</div>
         </div>
      </div>
   );
};
