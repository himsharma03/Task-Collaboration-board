import React, { useEffect, useState } from 'react';
import axios from 'axios';

const BoardList = ({ onBoardSelect, refreshTrigger }) => {
  const [boards, setBoards] = useState([]);

  useEffect(() => {
    const fetchBoards = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/boards');
        setBoards(res.data);
      } catch (err) {
        console.error('Error fetching boards:', err);
      }
    };

    fetchBoards();
  }, [refreshTrigger]);

  return (
    <div className="mb-6">
      <h2 className="text-[30px] text-blue-500 mb-4">Boards</h2>
      <ul className="space-y-2">
        {boards.map((board) => (
          <li key={board._id}>
            <button
              onClick={() => onBoardSelect(board)}
              className="w-full text-left  font-bold px-4 py-2 bg-blue-200 hover:bg-blue-500 text-black rounded-lg transition"
            >
              {board.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BoardList;
