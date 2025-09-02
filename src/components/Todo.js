import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { TodosContext } from '../contexts/TodosContext';
import { useContext,useState} from 'react';

//icons
import CheckIcon from '@mui/icons-material/Check';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
//MODAL

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';


export default function Todo({ todo }) {
  const [showDeleteDialog,setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updatedTodo,setUpdatedTodo]=useState({title:todo.title,details:todo.details})
  const { todos, setTodos } = useContext(TodosContext)
  //event handlers
  //check function
  function handleckeckclick(){
    const updatedTodos = todos.map((t) => {
      if (todo.id === t.id)
        { t.isCompleted = !t.isCompleted; }
      return t;
    })
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }
  //delete function
  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }
  function handleUpdateClick() {
    setShowUpdateDialog(true);
  }
  function handleDeleteDialogClose() {
    setShowDeleteDialog(false);
  }
  function handleUpdateDialogClose() {
    setShowUpdateDialog(false);
  }
  
  function handleDeleteClickConfirm() {
    const updatedTodos = todos.filter((t) => {
      // if (t.id === todo.id) {
      //   return false
      // } else {
      //   return true
      // }
      return t.id !== todo.id;
    })
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }
  function handleUpdateClickConfirm() {
    const updatedTodos = todos.map((t)=>{
      if (t.id === todo.id) {
        return {...t,title:updatedTodo.title,details:updatedTodo.details}
      }else{return t}
      
    })
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setShowUpdateDialog(false);
  }
  //=== event handlers ===\\
  return (
    <>
      {/*DELETE DIALOG */ }
      <Dialog
        style={{direction:'rtl'}}
        onClose={handleDeleteDialogClose}
        open={showDeleteDialog} 
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"هل أنت متأكد من حذف المهمة؟"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع عن الحذف بعد اتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDialogClose}>إغلاق</Button>
          <Button autoFocus onClick={handleDeleteClickConfirm}> نعم قم بتأكيد الحذف</Button>
        </DialogActions>
      </Dialog>
  {/*==DELETE DIALOG==*/}
  {/*UPDATE DIALOG==*/}
      <Dialog
        style={{direction:'rtl'}}
        onClose={handleUpdateDialogClose}
        open={showUpdateDialog} 
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"تعديل المهمه"}
        </DialogTitle>
        <DialogContent>
           <TextField
              autoFocus
              margin="dense"
              id="name"
              name="email"
              label="عنوان المهمه"
              fullWidth
              variant="standard"
              value={updatedTodo.title}
              onChange={(e)=>{setUpdatedTodo({...updatedTodo,title:e.target.value})}}
            />
           <TextField
              autoFocus
              margin="dense"
              id="name"
              name="email"
              label="تفاصيل المهمه"
              fullWidth
              variant="standard"
              value={updatedTodo.details}
              onChange={(e)=>{setUpdatedTodo({...updatedTodo,details:e.target.value})}}
            />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateDialogClose}>إغلاق</Button>
          <Button autoFocus onClick={handleUpdateClickConfirm}> تعديل</Button>
        </DialogActions>
      </Dialog>
  {/*==UPDATE DIALOG==*/}

      <Card className='todocard' sx={{ minWidth: 275, background: '#283593', color: 'white', marginTop: 1}}>
        <CardContent>
          <Grid container spacing={2}>
        
            <Grid size={8} >
              <Typography variant="h5" sx={{ textAlign: 'right',textDecoration:todo.isCompleted?"line-through":"none"}} component="div">
                 {todo.title}
              </Typography>
              <Typography variant="h7" sx={{ textAlign: 'right' }} component="div">
                {todo.details}
              </Typography>
            </Grid>
            <Grid size={4} display="flex" justifyContent="space-around" alignItems="center" >
              {/*check button */}
              <IconButton
                className="iconButton"
                aria-label="check"
                style={{ color:todo.isCompleted?'white':'#8bc34a', background:todo.isCompleted?'#8bc34a': 'white', border: 'solid #8bc34a 3px ' }}
                onClick={() => { handleckeckclick() }}  
                >
                <CheckIcon />
              </IconButton>
                {/*==check button==*/}
                {/*Edit button*/}
              <IconButton
                className="iconButton" aria-label="edit"
                style={{ color: '#1769aa', background: 'white', border: 'solid #1769aa 3px ' }}
                onClick={handleUpdateClick}
              >
                <EditOutlinedIcon />
              </IconButton>
                {/*==Edit button==*/}
                {/*delete button*/}
              <IconButton
                className="iconButton" aria-label="delete"
                style={{ color: '#b23c17', background: 'white', border: 'solid #b23c17 3px ' }}
                onClick={handleDeleteClick}
                
                >
                <DeleteIcon />
              </IconButton>
                {/*==delete button==*/}
              
            </Grid>
          </Grid>
   
        
        </CardContent>
        
      </Card>
    </>
  )
}