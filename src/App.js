import './App.css';
import Todolist from "./components/Todolist";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { TodosContext } from './contexts/TodosContext';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';

const initialTodos = [
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "كلمثقنكمثقنلمقثلة",
    isCompleted:false
  },
  {
    id: uuidv4(),
    title: "مراجعة",
    details: "كلمثقنكمثقنلمقثلة",
    isCompleted:false
  },
  {
    id: uuidv4(),
    title: " فقه",
    details: "كلمثقنكمثقنلمقثلة",
    isCompleted:false
  },
]

const theme = createTheme({
  typography: {
      fontFamily: ["Alexandria"]
  },
  palette: {
    primary: {
      main: "#009688",
      
    },
   
  },
});

//npx create-react-app todolist   
function App() {
  const [todos, setTodos] = useState(initialTodos);
 
  return (
  <ThemeProvider theme={theme}>
    <div className="App" style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#191b1f",
      height: "100vh",
      direction:"rtl"
    }}>
        <TodosContext.Provider value={{todos,setTodos}}>
          <Todolist  />
        </TodosContext.Provider>
      </div>
  </ThemeProvider>
  );
}

export default App;
