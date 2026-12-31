import {useState} from 'react';

function TodoList(){

    const [tasks,setTasks] = useState(["Eat breakfast", "Have shower","Walk the dog"]);
    const [newTask, setNewTask] =useState();

    function handleIpChange(e)
    {
        setNewTasks(e.target.value);
    }

    function addTask()
    {

    }

    function removeTask(index)
    {

    }

    function upTask(index)
    {

    }

    function downTask(index)
    {

    }

    return(
        <div className='all'>
        <div>
        <h1>To Do App</h1>
        <input type='text' value={newTask} onChange={handleIpChange} placeholder='Enter the task'/>
        <button className='add-btn' onClick={addTask}>Add Task</button>
        </div>
        <ol className='list-style'>
            {tasks.map((task,index)=>
            <li key={index}>
                <span className='text'>{task}</span>
                <button className='rem-btn' onClick={()=>removeTask(index)}>Delete</button>
                <button className='up-btn' onClick={()=>upTask(index)}>Up</button>
                <button className='down-btn' onClick={()=>downTask(index)}>Down</button>
            </li>
        )}
        </ol>
        </div>
    );
}

export default TodoList;