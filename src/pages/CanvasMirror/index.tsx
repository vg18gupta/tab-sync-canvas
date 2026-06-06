import CanvasDraw from 'react-canvas-draw';
import useSyncState from '../../hooks/useSyncState';
import { MY_CANVAS_BROADACAST_CHANNEL } from '../../constants';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function CanvasMirror() {
  const [canvasData] = useSyncState(MY_CANVAS_BROADACAST_CHANNEL, '');
  const canvasRef = useRef<CanvasDraw>(null);

  useEffect(() => {
    if (canvasRef.current && canvasData) {
      canvasRef.current.loadSaveData(canvasData, true);
    }
  }, [canvasData]);

  return (
    <>
      <CanvasDraw
        ref={canvasRef}
        canvasHeight={window.innerHeight}
        canvasWidth={window.innerWidth}
        lazyRadius={0}
        disabled
      />
      <div className="fixed left-1/2 top-[10px] z-10 -translate-x-1/2 flex flex-col items-center">
        <p className="text-sm text-[hsl(208,37%,20%,50%)]">
          Live mirror — draw on the{' '}
          <Link to="/">home</Link> page to see updates here instantly.
        </p>
      </div>
    </>
  );
}

export default CanvasMirror;
