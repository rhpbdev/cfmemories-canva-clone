import {
  CircleIcon,
  SquareIcon,
  SquareRoundCornerIcon,
  TriangleIcon,
} from 'lucide-react';

import type { ActiveTool, Editor } from '@/features/editor/types';
import { ShapeTool } from '@/features/editor/components/tools/shape-tool';
import { ToolSidebarClose } from '@/features/editor/components/sidebar/tool-sidebar-close';
import { ToolSidebarHeader } from '@/features/editor/components/sidebar/tool-sidebar-header';

import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ShapeSidebarProps {
  editor: Editor | undefined;
  activeTool: ActiveTool;
  onChangeActiveTool: (tool: ActiveTool) => void;
}

export const ShapeSidebar = ({
  editor,
  activeTool,
  onChangeActiveTool,
}: ShapeSidebarProps) => {
  const onClose = () => {
    onChangeActiveTool('select');
  };

  return (
    <aside
      className={cn(
        'bg-white relative border-r z-40 w-90 h-full flex flex-col',
        activeTool === 'elements' ? 'visible' : 'hidden',
        // ? 'transition-all duration-300 opacity-100'
        // : 'transition-all duration-300 w-0 opacity-0',
      )}
    >
      <ToolSidebarHeader
        title='Elements'
        description='Add shapes, lines, icons and more to your design.'
      />
      <ScrollArea>
        <div className='grid grid-cols-3 gap-4 p-4'>
          <ShapeTool onClick={() => editor?.addCircle()} icon={CircleIcon} />
          <ShapeTool onClick={() => editor?.addRectangle()} icon={SquareIcon} />
          <ShapeTool
            onClick={() => editor?.addRectangleRounded()}
            icon={SquareRoundCornerIcon}
          />
          <ShapeTool
            onClick={() => editor?.addDiamond()}
            icon={SquareIcon}
            iconClassName='rotate-45'
          />
          <ShapeTool
            onClick={() => editor?.addTriangle()}
            icon={TriangleIcon}
          />
          <ShapeTool
            onClick={() => editor?.addTriangleInverse()}
            icon={TriangleIcon}
            iconClassName='rotate-180'
          />
        </div>
      </ScrollArea>
      <ToolSidebarClose onClick={onClose} />
    </aside>

    // <aside
    //   aria-hidden={!isOpen}
    //   className={cn(
    //     'bg-white relative z-40 h-full overflow-hidden transition-[width,transform,opacity] duration-300 ease-in-out',
    //     isOpen
    //       ? 'w-90 translate-x-0 opacity-100 border-r'
    //       : 'w-0 -translate-x-2 opacity-0 border-r-0 pointer-events-none',
    //   )}
    // >
    //   <div className='w-90 h-full flex flex-col'>Shapes sidebar</div>
    // </aside>
  );
};
