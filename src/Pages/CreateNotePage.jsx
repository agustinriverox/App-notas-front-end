import NoteForm from "../Components/NoteForm"
import axios from "axios"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
const CreateNotePage = () => {
  const navigate = useNavigate();
  const handleCreate = async (note) => {
    try {
      await axios
        .post(`${import.meta.env.VITE_API_URL}/api/notes`, note)
        .then((res) => {
          if (res.status !== 201) {
            throw new Error("error al crear la nota");
          }

          toast.success("Nota creada con exito", {
            position: "top-center",
            autoClose: 3000,
            theme: "colored",
          });
          navigate("/");
        });
    } catch (error) {
      console.error(error);
      toast.error("Error al crear la nota ",{
        position:"bottom-center",
        autoClose:3000,
        theme:"colored"
      })
    }
  };
  return (
    <div>
      <NoteForm
        onSubmit={handleCreate}
        initialDate={{ title: "", content: "" }}
      />
    </div>
  );
};

export default CreateNotePage
