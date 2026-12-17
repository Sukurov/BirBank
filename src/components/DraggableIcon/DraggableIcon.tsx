import { useState } from "react";
import "./DraggableIcon.css";
import { TbMan } from "react-icons/tb";
import chatIconFixed from "../../assets/img/chat_icon_fiksed.svg";

export default function DraggableIcon() {
  const [leftPosition, setLeftPosition] = useState({
    x: 16,
    y: window.innerHeight / 2,
  });

  const [isDragging, setIsDragging] = useState(false);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(true);

    const startX = e.clientX;
    const startY = e.clientY;

    const startLeft = leftPosition.x;
    const startTop = leftPosition.y;

    const iconWidth = e.currentTarget.offsetWidth;
    const iconHeight = e.currentTarget.offsetHeight;

    function handlePointerMove(event: PointerEvent) {
      setLeftPosition({
        x: Math.max(
          0,
          Math.min(
            startLeft + event.clientX - startX,
            window.innerWidth - iconWidth
          )
        ),
        y: Math.max(
          0,
          Math.min(
            startTop + event.clientY - startY,
            window.innerHeight - iconHeight
          )
        ),
      });
    }

    function handlePointerUp() {
      setIsDragging(false);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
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
        onPointerDown={handlePointerDown}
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
