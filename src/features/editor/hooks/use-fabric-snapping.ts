import { Canvas, FabricObject, Line } from 'fabric';
import { useEffect } from 'react';

interface UseFabricSnappingProps {
  canvas: Canvas | null;
  snapThreshold?: number; // Distance in pixels to trigger snapping
  grid?: number; // Grid size for snapping to grid lines
}

const useFabricSnapping = ({
  canvas,
  snapThreshold = 10,
  grid = 100,
}: UseFabricSnappingProps) => {
  useEffect(() => {
    if (!canvas) return;

    const createVerticalGuideline = (canvas: Canvas, x: number, id: string) => {
      return new Line([x, 0, x, canvas.height], {
        id,
        stroke: 'rgba(255,0,0,0.5)',
        strokeWidth: 1,
        selectable: false,
        evented: false,
        opacity: 0.5,
        name: 'guideline',
      });
    };

    const createHorizontalGuideline = (
      canvas: Canvas,
      y: number,
      id: string,
    ) => {
      return new Line([0, y, canvas.width, y], {
        id,
        stroke: 'rgba(255,0,0,0.5)',
        strokeWidth: 1,
        selectable: false,
        evented: false,
        opacity: 0.5,
        name: 'guideline',
      });
    };

    const guidelineExists = (canvas: Canvas, name: string) => {
      const objects = canvas.getObjects('line');
      return objects.some((obj) => obj.name === name);
    };

    const clearGuidelines = () => {
      const guidelines = canvas
        .getObjects()
        .filter((obj) => obj.name === 'guideline');
      guidelines.forEach((guide) => canvas.remove(guide));
      canvas.requestRenderAll();
    };

    const handleObjectMoving = (e: { target: FabricObject }) => {
      const obj = e.target;
      obj.setCoords(); // Updates coordinate caches after moving

      const canvasWidth = canvas.getWidth();
      const canvasHeight = canvas.getHeight();

      const objLeft = obj.left || 0;
      const objTop = obj.top || 0;
      const objWidth = obj.getScaledWidth();
      const objHeight = obj.getScaledHeight();

      // 1. Snap to Canvas Boundaries
      if (objLeft < snapThreshold) obj.set({ left: 0 });
      if (objTop < snapThreshold) obj.set({ top: 0 });
      if (objLeft + objWidth > canvasWidth - snapThreshold) {
        obj.set({ left: canvasWidth - objWidth });
      }
      if (objTop + objHeight > canvasHeight - snapThreshold) {
        obj.set({ top: canvasHeight - objHeight });
      }

      // 2. Snap to Grid Lines
      const leftRemainder = objLeft % grid;
      const topRemainder = objTop % grid;

      if (leftRemainder < snapThreshold) {
        obj.set({ left: objLeft - leftRemainder });
        canvas.add(
          createVerticalGuideline(
            canvas,
            objLeft - leftRemainder,
            'snap-grid-vertical',
          ),
        );
      } else if (grid - leftRemainder < snapThreshold) {
        obj.set({ left: objLeft + (grid - leftRemainder) });
        canvas.add(
          createVerticalGuideline(
            canvas,
            objLeft + (grid - leftRemainder),
            'snap-grid-vertical',
          ),
        );
      }

      if (topRemainder < snapThreshold) {
        obj.set({ top: objTop - topRemainder });
        canvas.add(
          createHorizontalGuideline(
            canvas,
            objTop - topRemainder,
            'snap-grid-horizontal',
          ),
        );
      } else if (grid - topRemainder < snapThreshold) {
        obj.set({ top: objTop + (grid - topRemainder) });
        canvas.add(
          createHorizontalGuideline(
            canvas,
            objTop + (grid - topRemainder),
            'snap-grid-horizontal',
          ),
        );
      } else {
        // If not snapping to grid, clear any existing grid guidelines
        const gridGuidelines = canvas
          .getObjects()
          .filter(
            (obj) =>
              obj.name === 'guideline' || obj.name === 'snap-grid-horizontal',
          );
        gridGuidelines.forEach((guide) => canvas.remove(guide));
      }

      // 3. Snap to Other Objects (Edges)
      canvas.forEachObject((targ) => {
        if (targ === obj || !targ.selectable) return;

        const targLeft = targ.left || 0;
        const targTop = targ.top || 0;
        const targWidth = targ.getScaledWidth();
        const targHeight = targ.getScaledHeight();

        // Calculate distances to the active object's sides
        const distLeft = Math.abs(objLeft - (targLeft + targWidth));
        const distRight = Math.abs(objLeft + objWidth - targLeft);
        const distTop = Math.abs(objTop - (targTop + targHeight));
        const distBottom = Math.abs(objTop + objHeight - targTop);

        // Snap to right edge of target
        if (distLeft < snapThreshold) obj.set({ left: targLeft + targWidth });
        // Snap to left edge of target
        if (distRight < snapThreshold) obj.set({ left: targLeft - objWidth });
        // Snap to bottom edge of target
        if (distTop < snapThreshold) obj.set({ top: targTop + targHeight });
        // Snap to top edge of target
        if (distBottom < snapThreshold) obj.set({ top: targTop - objHeight });
      });

      obj.setCoords();
      canvas.requestRenderAll(); // Imperative re-render
    };

    const guidelines = guidelineExists(canvas, 'guideline');

    if (guidelines) {
      clearGuidelines();
    }

    canvas.on('object:moving', handleObjectMoving);

    return () => {
      canvas.off('object:moving', handleObjectMoving);
    };
  }, [canvas, snapThreshold, grid]);
};

export default useFabricSnapping;
