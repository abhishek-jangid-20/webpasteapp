import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addtopaste, updatetopaste } from '../redux/pasteSlice';

const Home = () => {
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [searchparam, setSearchparam] = useSearchParams();
  const pasteid = searchparam.get('id');
  const dispatch = useDispatch();
  const allPastes = useSelector((state) => state.paste.paste);

  useEffect(() => {
    if (pasteid) {
      const paste = allPastes.find((p) => p._id === pasteid);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteid])

  function handleSubmit() {
    const paste = {
      title: title.trim(),
      content: value.trim(),
      _id: pasteid || crypto.randomUUID(),
      created_at: new Date().toISOString(),
    }
    if (pasteid) {
      dispatch(updatetopaste(paste));
    } else {
      dispatch(addtopaste(paste));
    }
    setTitle('');
    setValue('');
    setSearchparam({});
  }
  return (
    <div className='flex flex-col gap-4 mt-4'>
      <div className='flex flex-row gap-4'>
        <input className='p-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm w-[66%] pl-5 text-white placeholder-gray-500 focus:border-blue-500 transition-colors outline-none'
          type="text" placeholder='paste your code here'
          value={title} onChange={(e) => setTitle(e.target.value)} />
        <button onClick={handleSubmit} className='p-3 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all font-semibold px-6'>{pasteid ? "Update" : "Generate"}</button>
      </div>
      <div className='flex flex-row gap-4'>
        <textarea className='p-4 rounded-2xl min-h-[500px] w-full border border-white/20 bg-white/5 backdrop-blur-sm text-white placeholder-gray-500 focus:border-blue-500 transition-colors outline-none' placeholder='paste your code here' value={value} onChange={(e) => setValue(e.target.value)}></textarea>
      </div>
    </div>

  )
}

export default Home
