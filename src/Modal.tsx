
import React from "react";

interface ModalProps {
  open: boolean;
  children: React.ReactNode;
}

const Modal = ({ open, children }: ModalProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        {children}
      </div>
    </div>
  );
};

export default Modal;
