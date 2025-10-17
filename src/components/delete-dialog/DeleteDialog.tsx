import type { FC } from "react";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";

type DeleteDialogProps = {
  visible: boolean;
  closeDialog: () => void;
  selectedName?: string;
  deleteUser: () => void;
};

const DeleteDialog: FC<DeleteDialogProps> = ({
  visible,
  closeDialog,
  selectedName,
  deleteUser,
}) => {
  return (
    <Dialog visible={visible} style={{ width: "40vw" }} onHide={closeDialog}>
      <div className="flex flex-col items-center ">
        <i style={{ color: "red" }} className="pi pi-trash text-4xl" />
        <h2 className="text-lg font-bold text-gray-400 ">¿Estás seguro?</h2>
        <div className="text-base mb-4 text-center">
          <p>¿Estás seguro de querer eliminar este registro?</p>
          <p>{`Usuario: ${selectedName}`}</p>
        </div>
        <div className="flex gap-4">
          <Button label="Cancelar" severity="secondary" onClick={closeDialog} />
          <Button label="Confirmar" severity="danger" onClick={deleteUser} />
        </div>
      </div>
    </Dialog>
  );
};

export default DeleteDialog;
