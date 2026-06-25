import {
  FILL_COLOR,
  type ActiveTool,
  type Editor,
} from '@/features/editor/types';
import { ToolSidebarClose } from '@/features/editor/components/sidebar/tool-sidebar-close';
import { ToolSidebarHeader } from '@/features/editor/components/sidebar/tool-sidebar-header';

import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ColorPicker } from '../tools/color-picker';

interface FillColorSidebarProps {
  editor: Editor | undefined;
  activeTool: ActiveTool;
  onChangeActiveTool: (tool: ActiveTool) => void;
}

export const FillColorSidebar = ({
  editor,
  activeTool,
  onChangeActiveTool,
}: FillColorSidebarProps) => {
  const value = editor?.getActiveFillColor() || FILL_COLOR;

  const onClose = () => {
    onChangeActiveTool('select');
  };

  const onChange = (value: string) => {
    editor?.changeFillColor(value);
  };

  return (
    <aside
      className={cn(
        'bg-white relative border-r z-40 w-90 h-full flex flex-col',
        activeTool === 'fill' ? 'visible' : 'hidden',
        // ? 'transition-all duration-300 opacity-100'
        // : 'transition-all duration-300 w-0 opacity-0',
      )}
    >
      <ToolSidebarHeader
        title='Fill Color'
        description='Change the fill color of the selected object.'
      />
      <ScrollArea>
        <div className='p-4 space-y-6'>
          <ColorPicker value={value} onChange={onChange} />
        </div>
      </ScrollArea>
      <ToolSidebarClose onClick={onClose} />
    </aside>
  );
};
