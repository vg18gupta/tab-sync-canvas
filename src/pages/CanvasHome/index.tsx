import CanvasDraw from 'react-canvas-draw';
import useSyncState from '../../hooks/useSyncState';
import { MY_CANVAS_BROADACAST_CHANNEL } from '../../constants';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Eraser, Undo } from 'lucide-react';

function CanvasHome() {
  const [, setCanvas] = useSyncState(MY_CANVAS_BROADACAST_CHANNEL, '');
  const canvasRef = useRef<CanvasDraw>(null);


    const handleChange = (canvas: CanvasDraw) => {
        setCanvas(canvas.getSaveData());
    };

    const handleUndo = () => {
        canvasRef.current?.undo();
        setCanvas(canvasRef.current?.getSaveData() ?? '');
      };
    
    const handleClear = () => {
        canvasRef.current?.clear();
        setCanvas(canvasRef.current?.getSaveData() ?? "");
    };

  return <>
    <CanvasDraw 
        ref={canvasRef} 
        canvasHeight={window.innerHeight}
        canvasWidth={window.innerWidth}
        lazyRadius={0}
        onChange={handleChange}
    />
          <div className="fixed left-1/2 top-[10px] z-10 -translate-x-1/2 flex flex-col items-center">
        <div className="p-3 rounded bg-white text-[#213547] flex items-center gap-2 w-fit shadow-[0px_0px_0.931px_0px_rgba(0,0,0,0.17),0px_0px_3.127px_0px_rgba(0,0,0,0.08),0px_7px_14px_0px_rgba(0,0,0,0.05)]">
          <div
            className="flex items-center gap-1 p-1 rounded-[5px] hover:cursor-pointer hover:bg-[hsl(221,57%,88%)]"
            role="button"
            onClick={() => handleUndo()}
          >
            <Undo />
            Undo
          </div>
          <div className="h-[30px] w-px bg-[hsl(208,37%,20%,50%)]" />
          <div
            className="flex items-center gap-1 p-1 rounded-[5px] hover:cursor-pointer hover:bg-[hsl(221,57%,88%)]"
            role="button"
            onClick={() => handleClear()}
          >
            <Eraser />
            Clear
          </div>
        </div>

        <p className="text-sm text-[hsl(208,37%,20%,50%)]">
          Start drawing on the canvas and visit the{" "}
          <Link target="_blank" to="/mirror">
            /mirror
          </Link>{" "}
          page to see a live mirrored version of your artwork.
        </p>
      </div>
  </>;
}


export default CanvasHome;
