import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';

const ViewPaste = () => {

  const { id } = useParams();

  const allPastes = useSelector((state) => state.paste.paste);

  const paste = allPastes.find((p) => p._id === id);

  console.log("Paste ->", paste);

  if (!paste) {
    return <div className='text-2xl mt-10 font-bold'>Paste not found</div>
  }

  return (
    <div className='flex flex-col gap-4 mt-4'>
      <div className='flex flex-row gap-4'>
        <input
          className='p-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm w-[66%] text-white outline-none'
          type="text"
          disabled
          placeholder='paste your code here'
          value={paste.title}
        />
        {/* Copy Button */}
        <button
          onClick={() => {
            navigator.clipboard.writeText(paste.content);
            toast.success("Copied to Clipboard");
          }}
          className='p-3 rounded-2xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all font-semibold px-6'
        >
          Copy
        </button>
      </div>
      <div className='flex flex-row gap-4'>
        <textarea
          className='p-4 rounded-2xl min-h-[500px] w-full border border-white/20 bg-white/5 backdrop-blur-sm text-white outline-none'
          disabled
          placeholder='paste your code here'
          value={paste.content}
        ></textarea>
      </div>
    </div>
  )
}

export default ViewPaste
