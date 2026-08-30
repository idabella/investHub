import {
  LucideAlertTriangle,
  LucideArrowLeft,
  LucideArrowRight,
  LucideAward,
  LucideBadgeCheck,
  LucideBanknote,
  LucideBell,
  LucideBot,
  LucideBriefcase,
  LucideBuilding2,
  LucideCalendar,
  LucideCalendarDays,
  LucideCamera,
  LucideChartArea,
  LucideCheck,
  LucideCheckCircle,
  LucideChevronDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideChevronsDown,
  LucideCircleAlert,
  LucideClock,
  LucideCompass,
  LucideCpu,
  LucideCrown,
  LucideDownload,
  LucideExternalLink,
  LucideEye,
  LucideEyeOff,
  LucideShare2,
  LucideGlobe,
  LucideGraduationCap,
  LucideHandshake,
  LucideHome,
  LucideHelpCircle,
  LucideLayoutDashboard,
  LucideLayers,
  LucideNetwork,
  LucideLoader2,
  LucideLock,
  LucideLogOut,
  LucideMail,
  LucideMapPin,
  LucideMenu,
  LucideMessageCircle,
  LucideMessagesSquare,
  LucideNewspaper,
  LucidePaperclip,
  LucideTreePalm,
  LucideLeaf,
  LucidePanelLeftClose,
  LucidePanelLeftOpen,
  LucidePencil,
  LucidePercent,
  LucidePhone,
  LucidePlus,
  LucideScissors,
  LucideSearch,
  LucideSend,
  LucideSettings,
  LucideShield,
  LucideShieldCheck,
  LucideSmartphone,
  LucideSparkles,
  LucideStar,
  LucideTag,
  LucideTrash2,
  LucideTrendingDown,
  LucideTrendingUp,
  LucideTruck,
  LucideAtSign,
  LucideUser,
  LucideUserPlus,
  LucideUserRound,
  LucideUsers,
  LucideVideo,
  LucideWallet,
  LucideWifi,
  LucideWheat,
  LucideX,
  LucidePlayCircle,
  LucideZap,
} from '@lucide/angular';

/** Icons registered globally via provideLucideIcons — use kebab-case names in templates. */
export const APP_ICONS = [
  // Layout & navigation
  LucideHome,
  LucideHelpCircle,
  LucideLayoutDashboard,
  LucideMenu,
  LucideX,
  LucideArrowLeft,
  LucideArrowRight,
  LucideChevronLeft,
  LucideChevronRight,
  LucideChevronDown,
  LucideChevronsDown,
  LucidePanelLeftClose,
  LucidePanelLeftOpen,
  // Feature pages
  LucideMessagesSquare,
  LucideMessageCircle,
  LucideCalendarDays,
  LucideCalendar,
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
  // Status & feedback
  LucideCheckCircle,
  LucideCircleAlert,
  LucideAlertTriangle,
  LucideCheck,
  LucideLoader2,
  LucideBadgeCheck,
  LucideShield,
  LucideShieldCheck,
  // Auth
  LucideMail,
  LucideLock,
  LucideEye,
  LucideEyeOff,
  LucideLogOut,
  // User types
  LucideUser,
  LucideUsers,
  LucideUserPlus,
  LucideBriefcase,
  LucideBuilding2,
  LucideHandshake,
  // Landing-specific stats
  LucideLayers,
  LucideAward,
  LucideTrendingUp,
  LucideTrendingDown,
  // Landing hero
  LucideCompass,
  LucideChevronsDown,
  LucideGlobe,
  LucideSparkles,
  // Opportunities & data
  LucideTag,
  LucideMapPin,
  LucideCalendar,
  LucideExternalLink,
  LucidePercent,
  LucidePhone,
  // Sectors
  LucideWheat,
  LucideTreePalm,
  LucideLeaf,
  LucideCpu,
  LucideZap,
  LucideScissors,
  LucideTruck,
  // Why Tunisia
  LucideGraduationCap,
  LucideWifi,
  LucideSmartphone,
  // Social / contact (brand icons replaced with generics — Lucide v1.x removed brand icons)
  LucideNetwork,
  LucideAtSign,
  LucideShare2,
  LucidePlayCircle,
  LucideNewspaper,
  LucideClock,
  // Misc
  LucideStar,
  LucideChartArea,
  LucideBanknote,
  LucideVideo,
  LucidePaperclip,
  LucideCamera,
  LucideBot,
  LucideSend,
] as const;

export type AppIconName =
  | 'bot'
  | 'send'
  | 'home'
  | 'help-circle'
  | 'layout-dashboard'
  | 'menu'
  | 'x'
  | 'arrow-left'
  | 'arrow-right'
  | 'chevron-left'
  | 'chevron-right'
  | 'chevron-down'
  | 'chevrons-down'
  | 'panel-left-close'
  | 'panel-left-open'
  | 'message-circle'
  | 'messages-square'
  | 'calendar-days'
  | 'calendar'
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
  | 'alert-triangle'
  | 'check'
  | 'loader-2'
  | 'badge-check'
  | 'shield'
  | 'shield-check'
  | 'mail'
  | 'lock'
  | 'eye'
  | 'eye-off'
  | 'log-out'
  | 'user'
  | 'users'
  | 'user-plus'
  | 'briefcase'
  | 'building-2'
  | 'handshake'
  | 'layers'
  | 'award'
  | 'trending-up'
  | 'trending-down'
  | 'compass'
  | 'globe'
  | 'sparkles'
  | 'tag'
  | 'map-pin'
  | 'external-link'
  | 'percent'
  | 'phone'
  | 'wheat'
  | 'tree-palm'
  | 'leaf'
  | 'cpu'
  | 'zap'
  | 'scissors'
  | 'truck'
  | 'graduation-cap'
  | 'wifi'
  | 'smartphone'
  | 'network'
  | 'at-sign'
  | 'share-2'
  | 'play-circle'
  | 'newspaper'
  | 'clock'
  | 'star'
  | 'chart-area'
  | 'banknote'
  | 'video'
  | 'paperclip'
  | 'camera';
