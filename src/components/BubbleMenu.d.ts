import type { CSSProperties, ReactElement, ReactNode } from "react";

export type BubbleMenuItem = {
  label: string;
  href: string;
  ariaLabel?: string;
  external?: boolean;
  rotation?: number;
  hoverStyles?: {
    bgColor?: string;
    textColor?: string;
  };
};

export type BubbleMenuSocialLink = {
  label: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
};

export type BubbleMenuProps = {
  logo: ReactNode | string;
  onMenuClick?: (open: boolean) => void;
  className?: string;
  style?: CSSProperties;
  menuAriaLabel?: string;
  menuBg?: string;
  menuContentColor?: string;
  useFixedPosition?: boolean;
  items?: BubbleMenuItem[];
  socialLinks?: BubbleMenuSocialLink[];
  animationEase?: string;
  animationDuration?: number;
  staggerDelay?: number;
};

export default function BubbleMenu(props: BubbleMenuProps): ReactElement;
