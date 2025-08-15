import { useState, startTransition, type CSSProperties } from "react";

export interface LightBulbButtonProps {
  label: string;
  font?: {
    fontSize?: number;
    fontFamily?: string;
    fontWeight?: number | string;
    lineHeight?: string | number;
    letterSpacing?: string | number;
    fontStyle?: string;
    textAlign?: "left" | "center" | "right";
  };
  style?: CSSProperties;
  defaultOn?: boolean;
  activeColor?: string;
  textColor?: string;
  activeTextColor?: string;
}

export const LightBulbButton: React.FC<LightBulbButtonProps> = ({
  label,
  font,
  style,
  defaultOn = true,
  activeColor = "#fff200",
  textColor = "#353535",
  activeTextColor = "#fff",
}) => {
  const [checked, setChecked] = useState(defaultOn);

  const handleToggle = () => {
    startTransition(() => setChecked((v) => !v));
  };

  return (
    <div
      style={{
        ...style,
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <label
        style={{
          cursor: "pointer",
          display: "flex",
          gap: 1,
          transition: "all 0.3s ease",
          width: "100%",
          height: "100%",
          alignItems: "center",
          userSelect: "none",
        }}
        onClick={handleToggle}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") handleToggle();
        }}
        tabIndex={0}
      >
        <input
          type="checkbox"
          checked={checked}
          onChange={handleToggle}
          style={{ display: "none" }}
        />

        {/* Socket */}
        <div
          style={{
            position: "relative",
            background: checked ? "#5c5c5c" : "#3c3c3c",
            width: 70,
            height: 60,
            borderRadius: "50px 5px 5px 50px",
            boxShadow: "inset 0 -4px 8px rgba(0,0,0,0.8)",
            transition: "all 0.3s ease",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: 4,
              right: 0,
              width: 60,
              height: 35,
              borderRadius: "50px 0 0 50px",
              background: "rgba(255,255,255,0.6)",
              border: "4px solid #353535",
              borderRight: 0,
              boxShadow: "inset 4px 0 8px 4px rgba(0,0,0,0.8)",
              filter: "blur(4px)",
              opacity: checked ? 1 : 0.3,
              transition: "all 0.3s ease",
            }}
          />
        </div>

        {/* Bulb */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            width: 160,
            height: 60,
            color: checked ? activeTextColor : textColor,
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "5px 50px 50px 5px",
            gap: 8,
            boxShadow: checked
              ? `inset 0 -4px 4px -1px rgba(255,255,255,0.5),0 0 2px ${activeColor}`
              : "inset 0 -4px 4px -1px rgba(255,255,255,0.1)",
            filter: checked
              ? `drop-shadow(0 0 2px ${activeColor})`
              : undefined,
            transition: "all 0.3s ease",
            zIndex: 2,
          }}
        >
          <svg
            fill="none"
            viewBox="0 0 131 151"
            width={22}
            style={{ zIndex: 2 }}
          >
            <path
              strokeWidth={8}
              stroke="currentColor"
              d="M1.00043 50.4999C80.0004 57.4999 102 50.4999 102 50.4999C102 50.4999 125 45.9999 127 31.4999C129 16.9998 115 1.49988 107.5 3.49988C100 5.49988 83.5004 16.9999 83.5004 75.4999C83.5004 83.9786 83.8466 91.4701 84.4622 98.0884M1 100.5C43.5028 96.7338 69.5067 97.0201 84.4622 98.0884M84.4622 98.0884C97.3045 99.0058 102 100.5 102 100.5C102 100.5 125 105 127 119.5C129 134 115 149.5 107.5 147.5C101.087 145.79 88.0938 137.134 84.4622 98.0884Z"
            />
          </svg>
          <span
            style={{
              fontWeight: font?.fontWeight || 600,
              fontSize: font?.fontSize || 18,
              fontFamily: font?.fontFamily,
              lineHeight: font?.lineHeight,
              letterSpacing: font?.letterSpacing,
              fontStyle: font?.fontStyle,
              textAlign: font?.textAlign,
              textShadow: checked ? `0 0 2px ${activeColor}` : undefined,
            }}
          >
            {label}
          </span>
        </div>
      </label>

      <style>{`
        @keyframes light {
          5% { transform: scale(1.1); }
          10% { transform: scale(1); }
          45% { transform: scale(1.1); }
          50% { transform: scale(1); opacity: 0.5; }
          95% { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
};
