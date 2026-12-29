
import { Zap } from "lucide-react";

function Wheel({ categories, rotation, spinning, onSpinEnd }) {
  const wheelBackground = `conic-gradient(
    ${categories.map((category, index) =>
      `${category.color} ${index * 45}deg ${(index + 1) * 45}deg`
    ).join(", ")}
  )`;

  return (
    <div className="wheel-wrapper">
      <div className="wheel-pointer" />

      <div
        className={`wheel ${spinning ? "spinning" : ""}`}
        style={{
          background: wheelBackground,
          transform: `rotate(${rotation}deg)`,
        }}
        onTransitionEnd={onSpinEnd}
      >
        <div className="wheel-labels">
          {categories.map((category, index) => {
            const angle = index * 45 + 22.5;

            return (
              <span
                key={category.id}
                className="wheel-label"
                style={{
                  transform: `rotate(${angle}deg) translateY(calc(-1 * var(--label-radius))) rotate(-${angle}deg)`,
                }}
              >
                {category.name}
              </span>
            );
          })}
        </div>

        <div className="wheel-center">
          <span className="center-zap">
            <Zap size={30} fill="currentColor" />
          </span>
          <span>DARE</span>
          <strong>DASH</strong>
        </div>
      </div>
    </div>
  );
}

export default Wheel;
