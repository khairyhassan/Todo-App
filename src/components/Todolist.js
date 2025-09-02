import * as React from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
  import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import { TodosContext } from '../contexts/TodosContext';
import {useState, useContext,useEffect } from 'react';

//uuid library for generate unique id


//icons
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';

//component
import Todo from './Todo';
import { v4 as uuidv4 } from 'uuid';



export default function Todolist() {
  const { todos, setTodos } = useContext(TodosContext);
  const [titleInput, setTitleInput] = useState('');
  const [displayedTodosType, setDisplayedTodosType] = useState("all")
  function handleAddClick() {
    //create new todo
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false,
    }
    //add the new todo
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    //clear input after adding the new todo
    setTitleInput('');
  }
  

  
  //filteration array
  const completedTodos = todos.filter((t) => {
    return t.isCompleted;
  });
  const nonCompletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });
  let todosToBeRendered = todos;
  if (displayedTodosType === "completed") { todosToBeRendered = completedTodos; }
  else if (displayedTodosType === "nonCompleted") { todosToBeRendered = nonCompletedTodos; }
  else { todosToBeRendered = todos }
  const todosjsx = todosToBeRendered.map((todo) => {
    return <Todo key={todo.id} todo={todo} />;
  })
  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos")) ?? [];
    setTodos(storageTodos)
  }, []);
  function changeDisplayedTodosType(e) {
    setDisplayedTodosType(e.target.value)
  
    return (
    
      <Container maxWidth="sm">
        <Card sx={{ minWidth: 275, textAlign: 'center', m: 1 }}
          style={{ maxHeight: "80vh", overflow: "scroll" }} >
          <CardContent>
        
            <Typography variant="h2" style={{ fontWeight: '700' }}>
              مهامي
            </Typography>
          
            <Divider />
            {/*====Filter Buttons====*/}
            <ToggleButtonGroup
              style={{ direction: 'ltr', marginTop: '30px', }}
              value={displayedTodosType}
              exclusive
              onChange={changeDisplayedTodosType}
              aria-label="text alignment"
              color='primary'
            >
              <ToggleButton value="nonCompleted" >غير منجز</ToggleButton>
              <ToggleButton value="completed" >منجز</ToggleButton>
              <ToggleButton value="all" >الكل</ToggleButton>
            </ToggleButtonGroup>
            {/*====/Filter Buttons\==== */}

            {/*====ALL TODOS ====*/}
            {todosjsx}
            {/*====/ALL TODOS\====*/}
            {/*====INPUT + DDBUTTON====*/}
            <Grid container spacing={1} style={{ marginTop: '5px' }}>
              <Grid size={8}>
                <TextField
                  id="outlined-basic"
                  label="عنوان المهمة"
                  variant="outlined"
                  style={{ width: '100%' }}
                  value={titleInput}
                  onChange={(e) => {
                    setTitleInput(e.target.value);
                  }} />
              </Grid>
              <Grid size={4}>
                <Button
                  variant="contained"
                  style={{ width: '100%', height: '100%' }}
                  onClick={() => { handleAddClick(); }}
                  disabled={titleInput.length <= 0}
                >إضافة</Button>
              </Grid>
            </Grid>
            {/*====/INPUT + DDBUTTON\====*/}

          </CardContent>
     
        </Card>
      </Container>
    
    );
  }
}