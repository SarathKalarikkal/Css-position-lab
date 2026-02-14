import { useState } from "react";

export type PositionType =
  | "static"
  | "relative"
  | "absolute"
  | "fixed"
  | "sticky";

export interface BoxState {
  id: string;
  name: string;
  position: PositionType;
  horizontalAnchor: "left" | "right";
  verticalAnchor: "top" | "bottom";
  left: number;
  right: number;
  top: number;
  bottom: number;
  zIndex: number;
  color: string;
  width: number;
  height: number;
}

export const usePositionState = () => {
  const [parentPosition, setParentPosition] = useState<PositionType>("relative");
  const [parentTop, setParentTop] = useState(0);
  const [parentLeft, setParentLeft] = useState(0);
  const [parentWidth, setParentWidth] = useState(500);
  const [parentHeight, setParentHeight] = useState(400);

  const [boxes, setBoxes] = useState<BoxState[]>([
    {
      id: "box-1",
      name: "Box 1",
      position: "absolute",
      horizontalAnchor: "left",
      verticalAnchor: "top",
      left: 20,
      right: 0,
      top: 20,
      bottom: 0,
      zIndex: 1,
      color: "#3b82f6",
      width: 120,
      height: 120,
    },
  ]);

  const [selectedBoxId, setSelectedBoxId] = useState<string>("box-1");

  const addBox = () => {
    const newId = `box-${Date.now()}`;
    const colors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    setBoxes([
      ...boxes,
      {
        id: newId,
        name: `Box ${boxes.length + 1}`,
        position: "absolute",
        horizontalAnchor: "left",
        verticalAnchor: "top",
        left: 50 + boxes.length * 20,
        right: 0,
        top: 50 + boxes.length * 20,
        bottom: 0,
        zIndex: boxes.length + 1,
        color: randomColor,
        width: 120,
        height: 120,
      },
    ]);
    setSelectedBoxId(newId);
  };

  const removeBox = (id: string) => {
    const newBoxes = boxes.filter((box) => box.id !== id);
    setBoxes(newBoxes);
    if (selectedBoxId === id && newBoxes.length > 0) {
      setSelectedBoxId(newBoxes[0].id);
    }
  };

  const updateBox = (id: string, updates: Partial<BoxState>) => {
    setBoxes(boxes.map((box) => (box.id === id ? { ...box, ...updates } : box)));
  };

  return {
    parentPosition,
    setParentPosition,
    parentTop,
    setParentTop,
    parentLeft,
    setParentLeft,
    parentWidth,
    setParentWidth,
    parentHeight,
    setParentHeight,
    boxes,
    selectedBoxId,
    setSelectedBoxId,
    addBox,
    removeBox,
    updateBox,
  };
};
