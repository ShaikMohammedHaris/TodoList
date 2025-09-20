import { useEffect, useState } from 'react';
import Navbar from './componets/Navbar';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid';
function App() {
  const [todo, setTodo] = useState("");
  const [todos,setTodos] = useState([]);
  const [finished, setfinished] = useState(true);
  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    console.log(todoString);
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos"));
      setTodos(todos);
    }
  }, [])
  const toggleFinished=()=>{
    setfinished(!finished); 
  }
  const saveToLs=(newTodos)=>{
    localStorage.setItem("todos",JSON.stringify(newTodos));
  }
  const handleEdit=(e,id)=>{  
    let t = todos.filter(i=>i.id===id);
    setTodo(t[0].todo);
    let newTodos = todos.filter(item=>{
      return item.id!==id;
    });
    setTodos(newTodos);
    saveToLs(newTodos);
  }
  const handleAdd=()=>{
    let newNodes = [...todos,{id:uuidv4(),todo,isCompleted:false}];

    setTodos(newNodes);
    setTodo("");
    saveToLs(newNodes);                                                                     

  }
  const handleDelete=(e,id)=>{
    let newTodos = todos.filter(item=>{
      return item.id!==id;
    });
    setTodos(newTodos);
    saveToLs(newTodos);
  }
  const handleChange=(e)=>{
    setTodo(e.target.value);
  }
  const handleCheckBox=(id)=>{
      let index = todos.findIndex(item=>{
        return item.id ===id;
      })
      console.log(index);
      let newTodos = [...todos];
      newTodos[index].isCompleted = !newTodos[index].isCompleted;
      setTodos(newTodos);
      saveToLs(newTodos);
  }
  return (
    <>
    <Navbar/>
      <div className='mx-3  md:container md:mx-auto my-5 rounded-xl py-5 px-3  bg-violet-100 min-h-[80vh] md:w-1/2'>
      <h1 className='font-bold text-center text-xl'>iTask - Manage Your Todos At One Place</h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className='text-lg font-bold mx-2'>Add a Todo</h2>
          <div className="flex">
          <input onChange={handleChange} value={todo} className='bg-white w-full rounded-full px-5 py-1'type="text"/>
          <button onClick={handleAdd} disabled={todo.length<=3} className='bg-violet-900 hover:bg-violet-600 disabled:bg-violet-800 mx-2 px-3 py-2 text-sm font-bold text-white rounded-full'>Save</button>
          </div>
        </div>
          <input type="checkbox" onChange={toggleFinished} checked={finished} /> Show Finished
          <h2 className='text-xl font-bold'>Your Todos</h2>
          <div className="todos">
            {todos.length===0 && <div>There are no items to display </div>}
            {todos.map(item=>{
            return (finished || !item.isCompleted) && <div key={item.id} className="todo flex  justify-between my-2">
              <div className='flex gap-5'>
             <input type="checkbox" checked={item.isCompleted} onChange={() => handleCheckBox(item.id)}/>
              <div  className={item.isCompleted==false?"":"line-through"} >{item.todo}</div>
              </div>
              <div className="buttons flex h-full">
                <button onClick={(e)=>{handleEdit(e,item.id)}} className='bg-violet-800 hover:bg-violet-950 px-2 py-1 text-sm font-bold text-white rounded-md mx-1'><FaEdit/></button>
                <button onClick={(e)=>{handleDelete(e,item.id)}} className='bg-violet-800 hover:bg-violet-950 px-2 py-1 text-sm font-bold text-white rounded-md mx-1'><MdDelete/></button>
              </div>
            </div>
              })}
          </div>
      </div>
    </>
  )
}
export default App