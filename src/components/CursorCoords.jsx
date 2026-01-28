import { useEffect, useRef } from "react";

const CursorCoords = () => {
  const labelRef = useRef(null);

  useEffect(() => {
    const label = labelRef.current;
    if (!label) return;

    const update = (event) => {
      const x = Math.round(event.clientX);
      const y = Math.round(event.clientY);
      label.textContent = `x=${x}, y=${y}`;
      const offset = 14;
      const width = label.offsetWidth;
      const height = label.offsetHeight;
      let left = event.clientX + offset;
      let top = event.clientY + offset;
      const maxLeft = window.innerWidth - width - 8;
      const maxTop = window.innerHeight - height - 8;
      if (left > maxLeft) left = maxLeft;
      if (top > maxTop) top = maxTop;
      label.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      label.style.opacity = "0.7";
    };

    const hide = () => {
      label.style.opacity = "0";
    };

    window.addEventListener("mousemove", update);
    window.addEventListener("mouseleave", hide);

    return () => {
      window.removeEventListener("mousemove", update);
      window.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <div
      ref={labelRef}
      className="pointer-events-none fixed left-0 top-0 z-20 text-[11px] uppercase tracking-[0.3em] text-ash-400 transition-opacity duration-300"
      style={{ opacity: 0 }}
    />
  );
};

export default CursorCoords;
