import {
  LucideAlertTriangle,
  LucideArrowLeft,
  LucideBadgeCheck,
  LucideBanknote,
  LucideBell,
  LucideCalendarDays,
  LucideCamera,
  LucideChartArea,
  LucideCheck,
  LucideCheckCircle,
  LucideChevronLeft,
  LucideChevronRight,
  LucideCircleAlert,
  LucideClock,
  LucideCrown,
  LucideDownload,
  LucideGlobe,
  LucideLayoutDashboard,
  LucideLoader2,
  LucideLock,
  LucideLogOut,
  LucideMail,
  LucideMenu,
  LucideMessagesSquare,
  LucidePaperclip,
  LucidePanelLeftClose,
  LucidePanelLeftOpen,
  LucidePencil,
  LucidePlus,
  LucideSearch,
  LucideSettings,
  LucideShield,
  LucideShieldCheck,
  LucideSparkles,
  LucideStar,
  LucideTrash2,
  LucideTrendingDown,
  LucideTrendingUp,
  LucideUserRound,
  LucideVideo,
  LucideWallet,
} from '@lucide/angular';

/** Icons registered globally via provideLucideIcons — use kebab-case names in templates. */
export const APP_ICONS = [
  LucideLayoutDashboard,
  LucideMessagesSquare,
  LucideCalendarDays,
  LucideWallet,
  LucideUserRound,
  LucideCrown,
  LucideSettings,
  LucideBell,
  LucideSearch,
  LucideDownload,
  LucidePencil,
  LucideTrash2,
  LucidePlus,
  LucideCheckCircle,
  LucideCircleAlert,
  LucideLogOut,
  LucideMenu,
  LucideMail,
  LucideLock,
  LucideGlobe,
  LucideShieldCheck,
  LucideTrendingUp,
  LucideTrendingDown,
  LucideLoader2,
  LucideClock,
  LucideStar,
  LucideChartArea,
  LucideBanknote,
  LucideChevronLeft,
  LucideChevronRight,
  LucideAlertTriangle,
  LucideVideo,
  LucidePaperclip,
  LucidePanelLeftClose,
  LucidePanelLeftOpen,
  LucideCamera,
  LucideBadgeCheck,
  LucideSparkles,
  LucideShield,
  LucideCheck,
  LucideArrowLeft,
] as const;

export type AppIconName =
  | 'layout-dashboard'
  | 'messages-square'
  | 'calendar-days'
  | 'wallet'
  | 'user-round'
  | 'crown'
  | 'settings'
  | 'bell'
  | 'search'
  | 'download'
  | 'pencil'
  | 'trash-2'
  | 'plus'
  | 'check-circle'
  | 'circle-alert'
  | 'log-out'
  | 'menu'
  | 'mail'
  | 'lock'
  | 'globe'
  | 'shield-check'
  | 'trending-up'
  | 'trending-down'
  | 'loader-2'
  | 'clock'
  | 'star'
  | 'chart-area'
  | 'banknote'
  | 'chevron-left'
  | 'chevron-right'
  | 'alert-triangle'
  | 'video'
  | 'paperclip'
  | 'panel-left-close'
  | 'panel-left-open'
  | 'camera'
  | 'badge-check'
  | 'sparkles'
  | 'shield'
  | 'check'
  | 'arrow-left';
