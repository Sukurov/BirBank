import { useState } from "react";
import "./DraggableIcon.css";
import { TbMan } from "react-icons/tb";
import chatIconFixed from "../../assets/img/chat_icon_fiksed.svg";

export default function DraggableIcon() {
  const [leftPosition, setLeftPosition] = useState({
    x: 20,
    y: window.innerHeight / 2,
  });

  const [isDragging, setIsDragging] = useState(false);

  function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(true);

    const startX = e.clientX;
    const startY = e.clientY;

    const startLeft = leftPosition.x;
    const startTop = leftPosition.y;

    function handleMouseMove(event: MouseEvent) {
      setLeftPosition({
        x: Math.max(
          0,
          Math.min(
            startLeft + event.clientX - startX,
            window.innerWidth - 54
          )
        ),
        y: Math.max(
          0,
          Math.min(
            startTop + event.clientY - startY,
            window.innerHeight - 54
          )
        ),
      });
    }

    function handleMouseUp() {
      setIsDragging(false);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  }

  return (
    <>
      {/* Soldakı sürüşdürülə bilən icon */}
      <div
        className={`draggable-icon ${isDragging ? "dragging" : ""}`}
        style={{
          left: leftPosition.x,
          top: leftPosition.y,
        }}
        onMouseDown={handleMouseDown}
      >
        <TbMan style={{ scale: "1.3" }} />
      </div>

      {/* Sağ aşağıdakı sabit icon */}
      <div className="fixed-icon">
        <img src={chatIconFixed} alt="Fixed icon" />
      </div>
    </>
  );
}
