import { useEffect, useState } from "react"

const NoteForm = ({onSubmit,initialDate}) => {
  const [note,setNotes] = useState(initialDate || {title:"",description:""});

  useEffect(()=>{
    if(initialDate){
      setNotes(initialDate)
    }
  },[initialDate])
  const handleChange = (e) =>{
    setNotes({
      ...note,
      [e.target.name]:e.target.value,
    });
  };
  const handleSubmit = (e) =>{
    e.preventDefault()
    onSubmit(note)
  }
  return (
    <form onSubmit={handleSubmit} className="bg-base-300 rounded-lg max-w-4xl mx-auto p-10" action="">
        <input className="block w-full mb-5 input lg:input-lg" placeholder="Titulo" type="text" id="title" name="title" value={note.title} onChange={handleChange} required></input>
        <textarea className="input lg:input-lg resize-y w-full mb-8 textarea"
         name="description" value={note.description} onChange={handleChange} id="description" placeholder="descripcion de la tarea" required>

        </textarea>
        <button className="btn btn-soft btn-primary">Guardar</button>
    </form> 
  )
}

export default NoteForm
