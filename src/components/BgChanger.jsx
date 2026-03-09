import { useState } from "react"
import Btn from "../utility/Btn"


const BgChanger = () => {

    const [bgColor, setBgColor] = useState("")

    const changeBg = (newColor) => {
        setBgColor(newColor)
    }
    

  return (
      <div className={`${bgColor} h-screen w-screen relative`}>
          
          <div className="absolute shadow-md bg-white w-250 h-14 rounded-xl top-150 left-60 flex items-center gap-5 px-3 py-2">
              
              <Btn text={"Red"} color={"red"} textColor={'text-black'} changBg={() => changeBg("red")}/>
              <Btn text={"Green"} color={"green"} textColor={'text-black'} changBg={() => changeBg("green")}/>
              <Btn text={"Blue"} color={"blue"} textColor={'text-black'} changBg={() => changeBg("blue")}/>
              <Btn text={"Olive"} color={"olive"} textColor={'text-black'} changBg={() => changeBg("olive")}/>
              <Btn text={"Gray"} color={"gray"} textColor={'text-black'} changBg={() => changeBg("gray")}/>
              <Btn text={"Yellow"} color={"yellow"} textColor={'text-black'} changBg={() => changeBg("yellow")}/>
              <Btn text={"Pink"} color={"pink"} textColor={'text-black'} changBg={() => changeBg("pink")}/>
              <Btn text={"Purple"} color={"purple"} textColor={'text-black'} changBg={() => changeBg("purple")}/>
              <Btn text={"White"} color={"white"} textColor={'text-black'} changBg={() => changeBg("white")}/>
              <Btn text={"Black"} color={"black"} textColor={'text-white'} changBg={() => changeBg("black")} />
              
              
          </div>
    </div>
  )
}

export default BgChanger