import { PanelMenu } from "primereact/panelmenu";
import { useNavigate } from "react-router-dom";

const SideMenu = () => {
  const navigate = useNavigate();
  const routes = [
    {
      label: "Usuarios",
      icon: "pi pi-fw pi-home",
      command: () => navigate("/users"),
    },
    {
      label: "Crear usuario",
      icon: "pi pi-fw pi-user-plus",
      command: () => navigate("/users/new"),
    },
  ];

  return (
    <aside className="w-64 min-w-64 max-w-64 h-full bg-white shadow-md">
      <PanelMenu model={routes} />
    </aside>
  );
};

export default SideMenu;
