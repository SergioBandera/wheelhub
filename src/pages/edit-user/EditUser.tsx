import Form from "../../components/side-menu/form/Form";

const EditUser = () => {
  return (
    <div className="flex flex-col items-center bg-gray-50 mt-4 py-4 px-4">
      <div className="flex items-center justify-between w-full max-w-5xl mb-4">
        <div className="flex items-center">
          <h1 className="text-4xl font-bold mr-3">Editar Usuarios</h1>
        </div>
      </div>
      <Form view={"edit"} />
    </div>
  );
};

export default EditUser;
