import type { FC } from "react";
import { Dialog } from "primereact/dialog";

type ErrorDialog = {
  visible: boolean;
  closeDialog: () => void;
  errorList: string[];
};
const ErrorDialog: FC<ErrorDialog> = ({ visible, closeDialog, errorList }) => {
  return (
    <Dialog visible={visible} style={{ width: "40vw" }} onHide={closeDialog}>
      <div className="flex flex-col items-center ">
        <i style={{ color: "red" }} className="pi pi-times text-4xl" />
        <h2 className="text-lg font-bold text-gray-400 ">
          Los siguientes campos estan vacios
        </h2>
        <div className="text-base mb-4 text-center">
          {errorList.map((error, i) => {
            return <p key={i}>{error}</p>;
          })}
        </div>
        <div className="flex gap-4"></div>
      </div>
    </Dialog>
  );
};

export default ErrorDialog;
