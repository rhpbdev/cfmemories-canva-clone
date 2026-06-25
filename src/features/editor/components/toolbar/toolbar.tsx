import { cn } from '@/lib/utils';
import { Hint } from '@/components/hint';
import { Button } from '@/components/ui/button';
import {
  FILL_COLOR,
  type ActiveTool,
  type Editor,
} from '@/features/editor/types';

interface ToolbarProps {
  editor: Editor | undefined;
  activeTool: ActiveTool;
  onChangeActiveTool: (tool: ActiveTool) => void;
}

export const Toolbar = ({
  editor,
  activeTool,
  onChangeActiveTool,
}: ToolbarProps) => {
  const fillColor = editor?.getActiveFillColor() || FILL_COLOR;

  if (editor?.selectedObjects.length === 0) {
    return (
      <div className='shrink-0 h-14 border-b bg-white w-full flex items-center overflow-x-auto z-49 p-2 gap-x-2' />
    );
  }

  return (
    <div className='shrink-0 h-14 border-b bg-white w-full flex items-center overflow-x-auto z-49 p-2 gap-x-2'>
      <div className='flex items-center h-full justify-center'>
        <Hint label='Color' side='bottom' sideOffset={5}>
          <Button
            onClick={() => onChangeActiveTool('fill')}
            size='icon'
            variant='ghost'
            className={cn(activeTool === 'fill' && 'bg-gray-100')}
          >
            <div
              className='rounded-xs size-4 border'
              style={{
                backgroundColor:
                  typeof fillColor === 'string' ? fillColor : '#000000',
              }}
            />
          </Button>
        </Hint>
      </div>
    </div>
  );
};
