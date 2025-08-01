import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TaskList = ({ boardId }) => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/tasks/${boardId}`);
        setTasks(res.data);
      } catch (err) {
        console.error('Error fetching tasks:', err);
      }
    };

    fetchTasks();
  }, [boardId]);

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Tasks</h3>
      <ul className="space-y-4">
        {tasks.map((task) => (
          <li
            key={task._id}
            className="bg-white border border-gray-200 shadow-sm rounded-lg p-4 hover:shadow-md transition"
          >
            <h4 className="text-md font-medium text-gray-900">{task.title}</h4>
             {task.description && (
      <p className="text-sm text-gray-600 mt-1">{task.description}</p>
    )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;


