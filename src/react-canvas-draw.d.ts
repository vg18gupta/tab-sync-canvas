declare module 'react-canvas-draw' {
  import { Component } from 'react';

  export interface CanvasDrawProps {
    onChange?: (canvasDraw: CanvasDraw) => void;
    loadTimeOffset?: number;
    lazyRadius?: number;
    brushRadius?: number;
    brushColor?: string;
    catenaryColor?: string;
    gridColor?: string;
    backgroundColor?: string;
    hideGrid?: boolean;
    canvasWidth?: number | string;
    canvasHeight?: number | string;
    disabled?: boolean;
    imgSrc?: string;
    saveData?: string;
    immediateLoading?: boolean;
    hideInterface?: boolean;
    gridSizeX?: number;
    gridSizeY?: number;
    gridLineWidth?: number;
    hideGridX?: boolean;
    hideGridY?: boolean;
    enablePanAndZoom?: boolean;
    mouseZoomFactor?: number;
    zoomExtents?: { min: number; max: number };
  }

  export default class CanvasDraw extends Component<CanvasDrawProps> {
    clear(): void;
    undo(): void;
    eraseAll(): void;
    getSaveData(): string;
    loadSaveData(saveData: string, immediate?: boolean): void;
    getDataURL(fileType?: string, useBgImage?: boolean, backgroundColour?: string): string;
    setCanvasSize(width: number, height: number): void;
    setViewBoxScale(scale: number): void;
    setViewBoxPoint(point: { x: number; y: number }): void;
    resetView(): void;
  }
}
