import "../Styles/Card.css";
import { useState } from "react";

const Card = () => {
  const [Color, SetColor] = useState([
    "blue",
    "red",
    "goldenrod",
    "aqua",
    "teal",
    "blueviolet",
    "chocolate",
  ]);

  const [Box_color, SetBox_color] = useState("black");
  return (
    <div className="Card_cont">
      <div className="Card_child">
        {/* color picker  */}
        <div className="color_picker">
          <h3>Pick any Color of your choice</h3>

          {/* Colors */}
          <div className="c_h">
            {Color.map((ele, idx) => {
              return (
                <button
                  className="colors"
                  style={{ backgroundColor: ele }}
                  key={idx}
                  // onClick={() => console.log(idx)}
                  onClick={() => SetBox_color(ele)}
                >
                  {" "}
                </button>
              );
            })}
          </div>
        </div>

        {/* Color box*/}
        <div className="color_box" style={{ backgroundColor: Box_color }}></div>
      </div>
    </div>
  );
};

export default Card;
