const Btn = ({ text , color , textColor , changBg}) => {
  return (
      <button className={`${color} ${textColor} h-10 w-20 rounded-xl px-5 py-3 text-xl flex items-center justify-center shadow cursor-pointer hover:-translate-y-1 duration-500`} onClick={changBg}>{ text }</button>
  )
}

export default Btn