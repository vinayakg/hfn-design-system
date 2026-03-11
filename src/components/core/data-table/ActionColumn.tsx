/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from 'react';
import { MoreVertical } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ActionOptions } from './options';

interface ActionColumnProps {
  rowData: any;
  actionBtnOptions: ActionOptions;
}

export const ActionColumn: React.FC<ActionColumnProps> = ({
  rowData,
  actionBtnOptions,
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Filter and prepare actions
  const availableActions = Array.isArray(actionBtnOptions?.moreMenu)
    ? actionBtnOptions?.moreMenu
        .map((option) => {
          let actionBtnCheck = option.visibility !== false;

          if (typeof option.visibility === 'function') {
            actionBtnCheck = option.visibility(rowData);
          }

          if (
            actionBtnCheck === true &&
            typeof option.visibilityCheck === 'function'
          ) {
            actionBtnCheck = option.visibilityCheck(rowData);
          }

          if (actionBtnCheck) {
            return {
              label: option.label,
              icon: option.icon,
              onClick: () => option.onClick(null, rowData),
              className:
                option.className ||
                (option.label?.toLowerCase().includes('delete')
                  ? 'text-red-600'
                  : ''),
            };
          }
          return null;
        })
        .filter(
          (action): action is NonNullable<typeof action> => action !== null
        )
    : [];

  // Don't render anything if no actions are available
  if (
    Array.isArray(actionBtnOptions?.moreMenu) &&
    availableActions.length === 0
  ) {
    return null;
  }

  // Mobile view: Show icon-only buttons with borders
  if (isMobile) {
    return (
      <div className="flex items-center gap-2">
        {actionBtnOptions && typeof actionBtnOptions?.custom === 'function' && (
          <>{actionBtnOptions?.custom(rowData)}</>
        )}
        {Array.isArray(availableActions) &&
          availableActions?.map((action, index) => (
            <button
              key={index}
              onClick={action?.onClick}
              className={`rounded-md border p-2 transition-colors hover:[#f5f5f5] ${action?.className || 'border-gray-300 text-gray-600 hover:text-gray-800'}`}
              title={action?.label}
            >
              {action?.icon && <span className="h-4 w-4">{action.icon}</span>}
            </button>
          ))}
      </div>
    );
  }

  // Desktop view: Show dropdown
  return (
    <div className="flex items-center justify-end relative gap-2">
      {actionBtnOptions && typeof actionBtnOptions?.custom === 'function' && (
        <>{actionBtnOptions?.custom(rowData)}</>
      )}
      {actionBtnOptions &&
        Array.isArray(actionBtnOptions?.moreMenu) &&
        actionBtnOptions?.moreMenu?.length > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1 text-gray-400 cursor-pointer transition-colors hover:text-gray-600">
                <MoreVertical className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-40 min-w-[120px] z-[9999] bg-white border-gray-200 shadow-lg"
              sideOffset={8}
            >
              {Array.isArray(availableActions) &&
                availableActions?.map((action, index) => (
                  <DropdownMenuItem
                    key={index}
                    onClick={action.onClick}
                    className={`cursor-pointer focus:bg-gray-100 !bg-white hover:!bg-[#f5f5f5] ${action.className || ''}`}
                    onSelect={(e) => e.preventDefault()}
                  >
                    {action.icon && (
                      <span className="mr-2 h-4 w-4">{action.icon}</span>
                    )}
                    {action.label}
                  </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
    </div>
  );
};

export default ActionColumn;
