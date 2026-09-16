'use client';

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
  type SpringOptions,
} from 'motion/react';
import React, {
  Children,
  cloneElement,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

export type DockItemData = {
  icon: React.ReactNode;
  label: React.ReactNode;
  onClick: () => void;
  className?: string;
};

export type DockProps = {
  items?: DockItemData[];
  className?: string;
  distance?: number;
  panelHeight?: number;
  baseItemSize?: number;
  dockHeight?: number;
  magnification?: number;
  spring?: SpringOptions;
};

type DockItemProps = {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  mouseX: MotionValue<number>;
  spring: SpringOptions;
  distance: number;
  baseItemSize: number;
  magnification: number;
  label?: React.ReactNode;
};

type DockLabelProps = {
  className?: string;
  children: React.ReactNode;
  isHovered?: MotionValue<number>;
};

type DockIconProps = {
  className?: string;
  children: React.ReactNode;
};

const DEFAULT_ITEMS: DockItemData[] = [
  {
    icon: '⌂',
    label: 'Home',
    onClick: () => {},
  },
  {
    icon: '▣',
    label: 'Archive',
    onClick: () => {},
  },
  {
    icon: '●',
    label: 'Profile',
    onClick: () => {},
  },
  {
    icon: '⚙',
    label: 'Settings',
    onClick: () => {},
  },
];

function DockItem({
  children,
  className = '',
  onClick,
  mouseX,
  spring,
  distance,
  magnification,
  baseItemSize,
  label,
}: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isHovered = useMotionValue(0);

  const mouseDistance = useTransform(mouseX, value => {
    const rect = ref.current?.getBoundingClientRect();

    if (!rect) {
      return Infinity;
    }

    return value - rect.left - rect.width / 2;
  });

  const targetSize = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [baseItemSize, magnification, baseItemSize]
  );

  const size = useSpring(targetSize, spring);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick?.();
    }
  };

  return (
    <motion.div
      ref={ref}
      style={{
        width: size,
        height: size,
      }}
      onHoverStart={() => isHovered.set(1)}
      onHoverEnd={() => isHovered.set(0)}
      onFocus={() => isHovered.set(1)}
      onBlur={() => isHovered.set(0)}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={[
        'relative inline-flex items-center justify-center',
        'rounded-full border-2 border-neutral-700',
        'bg-[#120F17] shadow-md',
        'cursor-pointer select-none',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      tabIndex={0}
      role="button"
      aria-label={typeof label === 'string' ? label : undefined}
    >
      {Children.map(children, child => {
        if (!React.isValidElement(child)) {
          return child;
        }

        return cloneElement(
          child as React.ReactElement<{
            isHovered?: MotionValue<number>;
          }>,
          {
            isHovered,
          }
        );
      })}
    </motion.div>
  );
}

function DockLabel({
  children,
  className = '',
  isHovered,
}: DockLabelProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isHovered) {
      return;
    }

    const unsubscribe = isHovered.on('change', latest => {
      setIsVisible(latest === 1);
    });

    return () => unsubscribe();
  }, [isHovered]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{
            opacity: 0,
            y: 0,
          }}
          animate={{
            opacity: 1,
            y: -10,
          }}
          exit={{
            opacity: 0,
            y: 0,
          }}
          transition={{
            duration: 0.2,
          }}
          className={[
            'absolute -top-6 left-1/2',
            'w-fit whitespace-pre',
            'rounded-md border border-neutral-700',
            'bg-[#120F17]',
            'px-2 py-0.5',
            'text-xs text-white',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          role="tooltip"
          style={{
            x: '-50%',
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DockIcon({
  children,
  className = '',
}: DockIconProps) {
  return (
    <div
      className={[
        'flex items-center justify-center',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}

export default function Dock({
  items = DEFAULT_ITEMS,
  className = '',
  spring = {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  },
  magnification = 70,
  distance = 200,
  panelHeight = 68,
  dockHeight = 256,
  baseItemSize = 50,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);
  const isHovered = useMotionValue(0);

  const safeItems = Array.isArray(items) ? items : DEFAULT_ITEMS;

  const maxHeight = useMemo(
    () =>
      Math.max(
        dockHeight,
        magnification + magnification / 2 + 4
      ),
    [dockHeight, magnification]
  );

  const heightRow = useTransform(
    isHovered,
    [0, 1],
    [panelHeight, maxHeight]
  );

  const height = useSpring(heightRow, spring);

  return (
    <motion.div
      style={{
        height,
        scrollbarWidth: 'none',
      }}
      className="relative mx-2 flex max-w-full items-center"
    >
      <motion.div
        onMouseMove={event => {
          isHovered.set(1);
          mouseX.set(event.clientX);
        }}
        onMouseLeave={() => {
          isHovered.set(0);
          mouseX.set(Infinity);
        }}
        className={[
          'absolute bottom-2 left-1/2',
          '-translate-x-1/2',
          'flex w-fit items-end gap-4',
          'rounded-2xl border-2 border-neutral-700',
          'bg-[#0b0a0f]/90',
          'px-4 pb-2',
          'backdrop-blur-md',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        style={{
          height: panelHeight,
        }}
        role="toolbar"
        aria-label="Application dock"
      >
        {safeItems.map((item, index) => (
          <DockItem
            key={`${typeof item.label === 'string' ? item.label : 'dock-item'}-${index}`}
            onClick={item.onClick}
            className={item.className}
            mouseX={mouseX}
            spring={spring}
            distance={distance}
            magnification={magnification}
            baseItemSize={baseItemSize}
            label={item.label}
          >
            <DockIcon>
              {item.icon}
            </DockIcon>

            <DockLabel>
              {item.label}
            </DockLabel>
          </DockItem>
        ))}
      </motion.div>
    </motion.div>
  );
}