'use client';

import {
  LayoutTemplateIcon,
  ImageIcon,
  // PresentationIcon,
  SettingsIcon,
  SparklesIcon,
  TypeOutlineIcon,
} from 'lucide-react';
import { type ActiveTool } from '@/features/editor/types';
import { SidebarItem } from '@/features/editor/components/sidebar/sidebar-items';

interface SidebarProps {
  activeTool: ActiveTool;
  onChangeActiveTool: (tool: ActiveTool) => void;
}

export const Sidebar = ({ activeTool, onChangeActiveTool }: SidebarProps) => {
  return (
    <aside className='bg-muted flex flex-col w-21 h-full overflow-y-auto'>
      <ul className='flex flex-col'>
        <SidebarItem
          icon={LayoutTemplateIcon}
          label='Templates'
          isActive={activeTool === 'templates'}
          onClick={() => onChangeActiveTool('templates')}
        />
        <SidebarItem
          icon={ImageIcon}
          label='Images'
          isActive={activeTool === 'images'}
          onClick={() => onChangeActiveTool('images')}
        />
        <SidebarItem
          icon={TypeOutlineIcon}
          label='Text'
          isActive={activeTool === 'text'}
          onClick={() => onChangeActiveTool('text')}
        />
        <SidebarItem
          icon={SparklesIcon}
          label='Elements'
          isActive={activeTool === 'elements'}
          onClick={() => onChangeActiveTool('elements')}
        />
        <SidebarItem
          icon={SettingsIcon}
          label='Settings'
          isActive={activeTool === 'settings'}
          onClick={() => onChangeActiveTool('settings')}
        />
      </ul>
    </aside>
  );
};
