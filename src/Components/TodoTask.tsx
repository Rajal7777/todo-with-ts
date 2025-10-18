import React from 'react';
import { ITask } from '../Interfaces';

//receiving props and fn deleteTodo
interface Props {
    task: ITask,
    deleteTodo(deleteTodo: string): void;
}
const TodoTask = ({ task, deleteTodo }: Props) => {
    return (
        <div className='task'>
            <div className="content">
                <span>{task.taskName}</span>
                <span>{task.deadline}</span>
                <button className='btn'
                    onClick={() =>
                        deleteTodo(task.taskName)}
                >x</button>
            </div>
        </div>
    );
};

export default TodoTask;