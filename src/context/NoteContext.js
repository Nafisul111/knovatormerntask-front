import { createContext } from "react";
import { useNavigate } from "react-router-dom";

const NoteContext = createContext()
export const NoteProvider = ({children})=>{
  const navigate = useNavigate()
  const handleNavigate = (path)=>{
    navigate(path)
  }
return (
  <NoteContext.Provider value={{ handleNavigate }}>
    {children}
  </NoteContext.Provider>
);
}
export default NoteContext;