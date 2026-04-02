import { useEffect, useState } from "react"
import CardNote from "../Components/CardNote"
import axios from "axios"
import formatData from "../utils/formatDate"
import { toast } from "react-toastify"


const apiURL = import.meta.env.VITE_API_URL;
const HomePage = () => {
  const[notes,setNotes] = useState([]);
  const[loading,SetLoading]=useState(true);
  useEffect(()=>{
    const fetchData = async ()=>{
      try{
        const response = await axios.get(`${apiURL}/api/notes`);
        setNotes(response.data);
        SetLoading(false);
        console.log(response);
      }catch(error){
        console.log(error);
      }

    };
    fetchData()
  },[]);

  const handleDelete = async(id) => {
    console.log("ID que llega:", id);

    try{

      const res = await axios.delete(`${apiURL}/api/notes/${id}`)
      
      if(res.status !==200){
        throw new Error("error al eliminar la nota")
      }

      setNotes(prevNotes => prevNotes.filter(note => note._id !==id) );
      toast.info("nota eliminada con exito",{
        position:"top-center",
        autoClose:"3000",
        theme:"colored",
      });
      
    }catch(error){
      console.error("error al eliminar")
      toast.success("error",{
        position:"top-center",
        autoClose:"3000",
        theme:"colored",
      });
    }

  }

  
  if(loading) return <span>Cargando ...</span>;
  return (
    
    <div className="grid grid-cols-[repeat(auto-fit,_minmax(280px,_1fr))] gap-4  xl:grid-cols-[repeat(auto-fit,_minmax(300px,_1fr))]">
      {notes.map(note =>(
        <CardNote
          key = {note._id}
          title={note.title}
          description={note.description}
          id={note._id}
          date = {formatData(note.createdAt)}
          onDelete = {handleDelete}
        />
      ))}
      
    </div>
  );
};

export default HomePage
