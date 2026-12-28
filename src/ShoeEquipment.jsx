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
  disabled = false,
  explorationOrder = false
}) {
  const slots = buildEquipmentSlots(items);
  const count = slots.filter(Boolean).length;
  const displayNames = ['Efficiency','Luck','Fever','Durability'];
  const displayColors = ['#b58b24','#43865c','#d57b32','#487eae'];

  return (
    <section
      className="mkt-equipment"
      aria-label="アイテム装備"
    >
      <header className="mkt-equipment-header">
        <strong className="mkt-art-plate equipment-title-art"><img src={jewelEquipmentArt} alt="" aria-hidden="true"/><span className="mkt-plate-label">アイテム装備</span></strong>
        <span>{count}/4</span>
      </header>

      <div className="mkt-equipment-slots">
        {[0,1,2,3].map(index => {const item=slots[index];return (
          <button
            key={index}
            type="button"
            className="mkt-equipment-slot" data-mkt512-explore={explorationOrder ? "yes" : undefined}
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
                (explorationOrder ? displayColors[index] : item?.color) || "#c5a6b8"
            }}
          >
            <div className="mkt-equipment-icon">
              {explorationArt(item) ? (
                <img className="mkt-exploration-slot-art" src={`${import.meta.env.BASE_URL}mkt-exploration-equipment/${explorationArt(item)}`}
                  alt={item.label} loading="lazy" decoding="async"
                  style={{width:"100%",height:"100%",maxWidth:80,maxHeight:80,objectFit:"contain"}} />
              ) : (item ? <PartIcon type={item?.type}/> : <EmptyEquipmentMark slot={index} modern={explorationOrder}/>)}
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
              {explorationOrder ? displayNames[index] : (item?.label || "未装備")}
            </span>
            <small hidden={explorationOrder || !!explorationArt(item)}>
              {explorationArt(item) ? null : Number.isFinite(item?.energyBonus)
                ? `+${item.energyBonus.toFixed(2)} E`
                : "―"}
            </small>
          </button>
        );})}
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


function EmptyEquipmentMark({ slot, modern }) {
 const paths = [
  <polygon points="12,2 15,9 22,9.5 17,14.5 18.5,22 12,18 5.5,22 7,14.5 2,9.5 9,9" />,
  <g>
   <circle cx="12" cy="12" r="9.5" />
   <path d="M16.5 7.5 14 14 7.5 16.5 10 10Z" />
  </g>,
  <path d="M12 21 4 13C-2 6 7 0 12 7C17 0 26 6 20 13Z" />,
  <path d="M12 2 21 6V12C21 17 17 20 12 23C7 20 3 17 3 12V6Z" />
 ];

 return (
  <svg
   viewBox="0 0 24 24"
   width="36"
   height="36"
   fill="none"
   stroke="#cc80a3"
   strokeWidth="1.65"
   strokeLinecap="round"
   strokeLinejoin="round"
   aria-hidden="true"
   style={{display:"block",flexShrink:0}}
  >
   {modern ? [<g><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></g>,<g><path d="M12 13C2 17 1 6 7 6c-1-6 10-6 10 0 6 0 5 11-5 7Z"/><path d="M12 12v9"/></g>,<path d="M12 2c3 6 1 7 5 9 1-2 2-3 2-4 5 8 0 15-7 15S1 15 7 8c0 4 3 4 3 1z"/>,paths[3]][slot] : paths[slot]}
  </svg>
 );
}
