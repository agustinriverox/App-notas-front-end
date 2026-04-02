import axios from "axios"
import NoteForm from "../Components/NoteForm"
import { useNavigate,useParams } from "react-router-dom"
import { useEffect,useState } from "react";
import { toast } from "react-toastify";
const apiURL = import.meta.env.VITE_API_URL;

const EditNote = () => {
  const [note,setNote] = useState([])
  const navigate = useNavigate();
  const {id} = useParams();
  useEffect(() => {
    const fetchNote = async () =>{
      try{

        const res = await axios.get(`${apiURL}/api/notes/${id}`)
        setNote(res.data);

      }catch(error){
        console.error(error)
      }
    };
    fetchNote();
  },[id])

  const handleUpdate = async(updateNote) =>{
    try{

      const res = await axios.put(`${apiURL}/api/notes/${id}`,updateNote)

      if(res.status !== 200){
        throw new error("algo paso al editar la nota")
      }

      toast.success("nota actualizada con exito",{
        position:"top-center",
        autoClose:3000,
        theme:"colored",
      })
      navigate("/")

    }catch(error){
     toast.error("error al actualizar la nota",{
        position:"top-center",
        autoClose:3000,
        theme:"colored",
      })
    }
  }


  return (
    <div>
      <NoteForm onSubmit={handleUpdate} initialDate={note} />
    </div>
  );
}

export default EditNote
