import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removefrompaste } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const Pastes = () => {
  const pastes = useSelector((state) => state.paste.paste);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchterm, setSearchterm] = useState('');

  const filteredpastes = pastes.filter((paste) => paste.title.toLowerCase().includes(searchterm.toLowerCase()));

  function handleDelete(id) {
    dispatch(removefrompaste(id));
  }

  function handleCopy(content) {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard");
  }

  return (
    <div className='flex flex-col gap-5 mt-5'>
      <input type="text"
        placeholder='search here...'
        className='p-3 rounded-2xl w-full mt-5 pl-5 bg-white/5 border border-white/20 text-white placeholder-gray-500 outline-none focus:ring-1 focus:ring-blue-500 transition-all'
        value={searchterm}
        onChange={(e) => setSearchterm(e.target.value)} />
      <div className='flex flex-col gap-5 mt-5'>
        {
          filteredpastes.length > 0 &&
          filteredpastes.map((paste) => {
            return (
              <div key={paste._id} className='border border-white/10 p-4 rounded-xl flex flex-col gap-2 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-colors shadow-lg'>
                <div className='flex flex-row justify-between items-center'>
                  <div className='text-xl font-bold capitalize text-start text-white'> {paste.title} </div>
                  <div className='flex flex-row gap-2'>
                    <button className='bg-white/10 text-white rounded-lg text-sm px-3 py-1 hover:bg-white/20 transition-all duration-300 border border-white/10 group-hover:border-white/20'
                      onClick={() => navigate(`/?id=${paste._id}`)}
                    >
                      Edit
                    </button>
                    <button className='bg-white/10 text-white rounded-lg text-sm px-3 py-1 hover:bg-white/20 transition-all duration-300 border border-white/10 group-hover:border-white/20'
                      onClick={() => navigate(`/pastes/${paste._id}`)}
                    >
                      View
                    </button>
                    <button className='bg-white/10 text-white rounded-lg text-sm px-3 py-1 hover:bg-white/20 transition-all duration-300 border border-white/10 group-hover:border-white/20'
                      onClick={() => handleDelete(paste._id)}
                    >
                      Delete
                    </button>
                    <button className='bg-white/10 text-white rounded-lg text-sm px-3 py-1 hover:bg-white/20 transition-all duration-300 border border-white/10 group-hover:border-white/20'
                      onClick={() => handleCopy(paste.content)}
                    >
                      Copy
                    </button>
                    <button className='bg-white/10 text-white rounded-lg text-sm px-3 py-1 hover:bg-white/20 transition-all duration-300 border border-white/10 group-hover:border-white/20'
                      onClick={() => {
                        const link = `${window.location.origin}/pastes/${paste._id}`;
                        navigator.clipboard.writeText(link);
                        toast.success("Link copied");
                      }}
                    >
                      Share
                    </button>
                  </div>
                </div>
                <div className='text-start text-gray-400 text-sm'>
                  {new Date(paste.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
                <div className='text-start text-gray-300 mt-2 truncate max-h-[100px] overflow-hidden'>
                  {paste.content.substring(0, 100)}...
                </div>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default Pastes
