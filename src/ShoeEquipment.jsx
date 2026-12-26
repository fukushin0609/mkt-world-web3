import jewelEquipmentArt from "./sakura-jewel/equipment.png";
import React from "react";

import {
  buildEquipmentSlots,
  RANK_COLORS
} from "./shoe-equipment-view.mjs";

import "./shoe-equipment.css";
import { explorationArt } from "./exploration-equipment.mjs";

const icons = {
  cushion:"M3 13 Q12 4 21 13 L20 18 Q12 22 4 18Z",
  insole:"M10 2 Q20 2 18 12 Q13 16 14 20 Q9 25 6 19 Q3 15 8 9Z",
  sole:"M3 8 Q12 12 21 8 L21 16 Q12 21 3 16Z",
  core:"M13 2 L5 13 H11 L10 22 L20 9 H14Z"
};

function PartIcon({type}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="32"
      height="32"
      aria-hidden="true"
    >
      {icons[type] ? (
        <path
          d={icons[type]}
          fill="currentColor"
          stroke="currentColor"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M12 5 V19 M5 12 H19"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export default function ShoeEquipment({
  items = [],
  energyBonus = null,
  onSelectSlot,
  disabled = false
}) {
  const slots = buildEquipmentSlots(items);
  const count = slots.filter(Boolean).length;

  return (
    <section
      className="mkt-equipment"
      aria-label="シューズ装備"
    >
      <header className="mkt-equipment-header">
        <strong className="mkt-art-plate equipment-title-art"><img src={jewelEquipmentArt} alt="" aria-hidden="true"/><span className="mkt-plate-label">シューズ装備</span></strong>
        <span>{count}/4</span>
      </header>

      <div className="mkt-equipment-slots">
        {slots.map((item,index) => (
          <button
            key={index}
            type="button"
            className="mkt-equipment-slot"
            disabled={
              disabled ||
              typeof onSelectSlot !== "function"
            }
            onClick={()=>onSelectSlot?.(index,item)}
            aria-label={
              `装備枠${index+1} ${
                item?.label || "未装備"
              }`
            }
            style={{
              "--part-color":
                item?.color || "#c5a6b8"
            }}
          >
            <div className="mkt-equipment-icon">
              {explorationArt(item) ? (
                <img src={`${import.meta.env.BASE_URL}mkt-exploration-equipment/${explorationArt(item)}`}
                  alt={`${item.label} Lv.${item.level}`} loading="lazy" decoding="async"
                  style={{width:"100%",height:"100%",maxWidth:80,maxHeight:80,objectFit:"contain"}} />
              ) : <PartIcon type={item?.type}/>}
              {item?.compatibility && (
                <span
                  className="mkt-equipment-rank"
                  style={{
                    color:RANK_COLORS[
                      item.compatibility
                    ] || "#9295a0"
                  }}
                >
                  {item.compatibility}
                </span>
              )}
            </div>
            <span className="mkt-equipment-name">
              {item?.label || "未装備"}
            </span>
            <small>
              {Number.isFinite(item?.energyBonus)
                ? `+${item.energyBonus.toFixed(2)} E`
                : "―"}
            </small>
          </button>
        ))}
      </div>

      {Number.isFinite(energyBonus) && (
        <footer className="mkt-equipment-bonus">
          装備ボーナス
          <strong>
            +{energyBonus.toFixed(2)} E
          </strong>
        </footer>
      )}
    </section>
  );
}
