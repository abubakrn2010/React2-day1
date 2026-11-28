
// import React from "react";
// import { Dialog, DialogContent } from "@/Components/ui/dialog";

// interface ModalProps {
//   open: boolean;
//   children: React.ReactNode;
// }

// const Modal = ({ open, children }: ModalProps) => {
//   return (
//     <Dialog open={open}>
//       <DialogContent className="p-6">
//         {children}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default Modal;



import React from "react";
import { Dialog, DialogContent } from "@/Components/ui/dialog";

interface ModalProps {
  open: boolean;
  children: React.ReactNode;
}

const Modal = ({ open, children }: ModalProps) => {
  return (
    <Dialog open={open}>
      <DialogContent className="p-6">
        {children}
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
