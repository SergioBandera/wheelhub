import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Password } from "primereact/password";
import { Calendar } from "primereact/calendar";
import { useState } from "react";
import { useAplicationContext } from "../../../hooks/useAplicationContext";
import { formatDateToBack, formatDateToPrint } from "../../../utils/utils";
import { Button } from "primereact/button";
import ErrorDialog from "../../error-dialog/ErrorDialog";
import { useNavigate } from "react-router-dom";

const Form = ({ view }: { view: string }) => {
  const { context, setContext } = useAplicationContext();
  const navigate = useNavigate();
  const [error, setError] = useState(false);
  const [errorList, setErrorList] = useState<string[]>([]);
  const [formValues, setFormValues] = useState(
    view === "edit"
      ? {
          name: context.selectedUser?.name,
          email: context.selectedUser?.email,
          password: context.selectedUser?.password,
          user: context.selectedUser?.user,
          birthdate: formatDateToPrint(context.selectedUser?.birthdate),
          rol: context.selectedUser?.rol,
          status: "pending",
        }
      : {
          name: "",
          email: "",
          password: "",
          user: "",
          birthdate: null,
          rol: "",
          status: "pending",
        }
  );

  const addNewUser = async () => {
    const dataValues = {
      ...formValues,
      birthdate: formatDateToBack(formValues.birthdate),
    };
    try {
      const response = await fetch("http://localhost:4000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataValues),
      });
      const data = await response.json();
      if (data) {
        console.log(data);
        setContext({ ...context, users: [...(context.users ?? []), data] });
        navigate("/users");
      }
    } catch (error) {
      console.error("Error adding new user", error);
    }
  };

  const updateUser = async () => {
    try {
      const id = context.selectedUser?.id;
      const response = await fetch(`http://localhost:4000/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formValues,
          id,
          birthdate: formatDateToBack(formValues.birthdate),
        }),
      });
      const data = await response.json();
      if (data) {
        setContext({
          ...context,
          users: context.users
            ? context.users.map((user) =>
                user.id === id ? { ...user, ...data } : user
              )
            : [],
        });
        navigate("/users");
      }
    } catch (error) {
      console.error("Error updating user", error);
    }
  };

  const getEmptyFields = (values: Record<string, any>): string[] => {
    return Object.entries(values)
      .filter(([, value]) => value === "" || value === null)
      .map(([key]) => key);
  };

  const closeDialog = () => {
    setError(false);
  };

  const onGeneralChange = (e: any) => {
    setFormValues({ ...formValues, [e.target.id]: e.target.value });
  };
  const onSpecificChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: string
  ) => {
    setFormValues({ ...formValues, [field]: e.target.value });
  };

  const onClickHandler = () => {
    const validateFields = getEmptyFields(formValues);
    if (validateFields.length > 0) {
      setErrorList(validateFields);
      setError(true);
    } else {
      if (view === "edit") {
        updateUser();
      } else {
        addNewUser();
      }
    }
  };
  return (
    <div className="flex flex-col justify-evenly ">
      <ErrorDialog
        visible={error}
        closeDialog={closeDialog}
        errorList={errorList}
      />
      <div className="flex gap-8 mb-4 ">
        <div className="flex-1 flex flex-col">
          <label htmlFor="name" className="mb-2">
            Nombre
          </label>
          <InputText
            id="name"
            value={formValues.name}
            placeholder="Nombre"
            onChange={onGeneralChange}
          />
        </div>
        <div className="flex-2 flex flex-col">
          <label htmlFor="email" className="mb-2">
            Email
          </label>
          <InputText
            id="email"
            value={formValues.email}
            placeholder="Email"
            onChange={onGeneralChange}
          />
        </div>
      </div>

      <div className="flex gap-8 mb-4">
        <div className="flex-1 flex flex-col">
          <label htmlFor="user" className="mb-2">
            Usuario
          </label>
          <InputText
            id="user"
            value={formValues.user}
            placeholder="Usuario"
            onChange={onGeneralChange}
          />
        </div>

        <div className="flex-1 flex flex-col">
          <label htmlFor="password" className="mb-2">
            Contraseña
          </label>
          <Password
            id="password"
            value={formValues.password}
            toggleMask
            feedback={false}
            tabIndex={1}
            placeholder="Contraseña"
            onChange={(e) => onSpecificChange(e, "password")}
          />
        </div>
      </div>

      <div className="flex gap-8 mb-4">
        <div className="flex-1 flex flex-col">
          <label htmlFor="birthdate" className="mb-2">
            Fecha de nacimiento
          </label>
          <Calendar
            id="birthdate"
            value={formValues.birthdate}
            onChange={onGeneralChange}
            dateFormat="yy-mm-dd"
            placeholder="Fecha"
          />
        </div>
        <div className="flex-1 flex flex-col">
          <label htmlFor="rol" className="mb-2">
            Rol
          </label>
          <Dropdown
            id="rol"
            options={[
              { label: "Administrador", value: "Administrador" },
              { label: "Usuario", value: "Usuario" },
            ]}
            value={formValues.rol}
            placeholder="Rol"
            onChange={onGeneralChange}
          />
        </div>
      </div>
      <div className="flex justify-end pt-2 ">
        <Button
          label="Guardar"
          className="px-6 py-3"
          onClick={onClickHandler}
        />
      </div>
    </div>
  );
};

export default Form;
