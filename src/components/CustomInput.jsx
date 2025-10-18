import React from "react"

const CustomInput = ({ placeholder, ref, type, id, }) => {
  return (
    <div className='w-100 border-b-[.5px] border-stone-600 my-3'>
      <input type={type ?? 'text'} ref={ref} placeholder={placeholder ?? 'Custom Input'} id={id} className='w-100 outline-none border-0 placeholder-stone-600 text-xl pl-4 pr-2 py-2' required />
    </div>
  )
}

export default CustomInput