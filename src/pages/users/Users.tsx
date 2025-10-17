import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { useAplicationContext } from "../../hooks/useAplicationContext";
import { useEffect, useRef, useState } from "react";
import { Tag } from "primereact/tag";
import type { User } from "../../types/context";
import { Menu } from "primereact/menu";
import { printStatus } from "../../utils/printUtils";
import { Button } from "primereact/button";
import { Badge } from "primereact/badge";
import { InputText } from "primereact/inputtext";
import { useNavigate } from "react-router-dom";
import { Dropdown } from "primereact/dropdown";
import DeleteDialog from "../../components/delete-dialog/DeleteDialog";

const Users = () => {
  const { context, setContext } = useAplicationContext();
  const [visible, setVisible] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const menu = useRef<Menu>(null);
  const navigate = useNavigate();
  const statusBody = (product: User) => {
    const printOptions = printStatus(product.status);
    return <Tag value={printOptions.text} severity={printOptions.severity} />;
  };

  const navToNewUser = () => {
    navigate("/users/new");
  };
  const navToEditUser = () => {
    navigate("/users/edit");
  };

  const handleResetFilters = () => {
    setContext({
      ...context,
      filters: {
        name: { value: "", matchMode: "contains" },
        email: { value: "", matchMode: "contains" },
        rol: { value: "", matchMode: "contains" },
      },
    });
  };

  const onDropDownFilterChange = (value: string) => {
    setContext({
      ...context,
      filters: {
        ...context.filters,
        rol: { value, matchMode: "contains" },
      },
    });
  };

  const onFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const field = e.target.dataset.field;
    if (!field) return;
    const value = e.target.value;

    setContext({
      ...context,
      filters: {
        ...context.filters,
        [field]: { value, matchMode: "contains" },
      },
    });
  };

  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:4000/users");
      const data = await response.json();
      setContext({ ...context, users: data });
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const deleteUser = async () => {
    try {
      const response = await fetch(
        `http://localhost:4000/users/${context.selectedUser?.id}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) throw new Error("Error al eliminar usuario");

      const newUsers = context.users
        ? context.users.filter((user) => user.id !== context.selectedUser?.id)
        : null;
      setContext({ ...context, users: newUsers });
      closeDialog();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  const getDataFromSelectedUser = () => {
    const selectedUser = context.users?.find((user) => user.id === selectedId);
    setContext({ ...context, selectedUser });
    console.log(selectedUser);
  };

  const closeDialog = () => {
    setVisible(false);
  };

  const onClickDelete = () => {
    setVisible(true);
  };

  const menuItems = [
    {
      label: "Editar",
      icon: "pi pi-pencil",
      command: () => {
        getDataFromSelectedUser();
        navToEditUser();
      },
    },
    {
      label: "Eliminar",
      icon: "pi pi-trash",
      command: () => {
        getDataFromSelectedUser();
        onClickDelete();
      },
    },
  ];

  const actionTemplate = (rowData: User) => {
    const onClickHandler = (event: React.MouseEvent<HTMLButtonElement>) => {
      setSelectedId(rowData.id);
      if (menu.current) {
        menu.current.toggle(event);
      }
    };

    return (
      <Button
        icon="pi pi-ellipsis-v"
        className="p-button-rounded p-button-text"
        onClick={onClickHandler}
      />
    );
  };

  useEffect(() => {
    if (context.users === null) {
      fetchUsers();
    }
  }, []);

  return (
    <>
      <Menu model={menuItems} popup ref={menu} />
      <DeleteDialog
        visible={visible}
        closeDialog={closeDialog}
        selectedName={context.selectedUser?.name}
        deleteUser={deleteUser}
      />
      <div className="flex flex-col items-center justify-start min-h-screen bg-gray-50 mt-4 py-4 px-4">
        <div className="flex items-center justify-between w-full max-w-5xl mb-4">
          <div className="flex items-center">
            <h1 className="text-4xl font-bold mr-3">Usuarios</h1>
            <Badge
              className="bg-gray-200 text-gray-500 font-medium  "
              value={context.users?.length ?? 0}
            ></Badge>
          </div>
          <Button
            className=" font-bold px-7 py-3 rounded-lg shadow hover:bg-lime-400 transition-colors"
            label="Nuevo Usuario"
            onClick={navToNewUser}
          />
        </div>
        <div className="flex justify-between items-center w-full max-w-5xl mb-4 gap-8">
          <Button
            icon="pi pi-filter-slash"
            outlined
            aria-label="Limpiar filtros"
            onClick={handleResetFilters}
          />
          <InputText
            className="w-1/4"
            data-field={"name"}
            type="search"
            value={
              "value" in context.filters.name ? context.filters.name.value : ""
            }
            onChange={onFilterChange}
            placeholder="Buscar por nombre de usuario"
          />
          <InputText
            className="w-1/4"
            data-field={"email"}
            value={
              "value" in context.filters.email
                ? context.filters.email.value
                : ""
            }
            type="search"
            onChange={onFilterChange}
            placeholder="Buscar por email"
          />
          <Dropdown
            className="w-1/4"
            data-field={"rol"}
            options={[
              { label: "Administrador", value: "Administrador" },
              { label: "Usuario", value: "Usuario" },
            ]}
            value={
              "value" in context.filters.rol ? context.filters.rol.value : ""
            }
            type="search"
            onChange={(e) => onDropDownFilterChange(e.value)}
            placeholder="Buscar por Rol"
          />
        </div>
        <DataTable
          tableStyle={{ minWidth: "80vw" }}
          dataKey="id"
          value={context.users ?? []}
          showGridlines
          resizableColumns
          paginator
          rows={10}
          filters={context.filters}
          rowsPerPageOptions={[5, 10, 25]}
          stateStorage="session"
          stateKey="my-table-state"
          paginatorTemplate="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink RowsPerPageDropdown"
          currentPageReportTemplate="{currentPage} de {totalPages}"
        >
          <Column align={"center"} sortable field="id" header="Id" />
          <Column align={"center"} sortable field="name" header="Nombre" />
          <Column align={"center"} sortable field="user" header="Usuario" />
          <Column align={"center"} sortable field="email" header="Email" />
          <Column
            align={"center"}
            sortable
            field="birthdate"
            header="Fecha Nacimiento"
          />
          <Column align={"center"} sortable field="rol" header="Rol" />
          <Column
            align={"center"}
            sortable
            field="status"
            header="Estado"
            body={statusBody}
          />
          <Column align={"center"} body={actionTemplate} />
        </DataTable>
      </div>
    </>
  );
};

export default Users;
