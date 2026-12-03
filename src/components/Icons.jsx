import {
  ArrowLeft as LucideArrowLeft,
  ArrowUpRight as LucideArrowUpRight,
  Check as LucideCheck,
  Copy as LucideCopy,
  Cpu as LucideCpu,
  Disc3 as LucideDisc3,
  FolderGit2 as LucideFolderGit2,
  HardDrive as LucideHardDrive,
  Headphones as LucideHeadphones,
  Layers as LucideLayers,
  Mail as LucideMail,
  Monitor as LucideMonitor,
  Radio as LucideRadio,
  RotateCcw as LucideRotateCcw,
  Smartphone as LucideSmartphone,
  Terminal as LucideTerminal,
  Watch as LucideWatch,
  Wrench as LucideWrench,
  X as LucideX,
} from 'lucide-react'
import {
  siAndroid,
  siGithub,
  siKotlin,
  siLinux,
  siRust,
  siSpotify,
  siTelegram,
  siWearos,
  siX,
} from 'simple-icons'

const STROKE = 1.65

export function ArrowUpRight({ size = 14, className }) {
  return <LucideArrowUpRight size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function ArrowLeft({ size = 14, className }) {
  return <LucideArrowLeft size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function CopyIcon({ size = 14, className }) {
  return <LucideCopy size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function CheckIcon({ size = 14, className }) {
  return <LucideCheck size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function CloseIcon({ size = 14, className }) {
  return <LucideX size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function ResetIcon({ size = 13, className }) {
  return <LucideRotateCcw size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function TerminalIcon({ size = 15, className }) {
  return <LucideTerminal size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function CpuIcon({ size = 15, className }) {
  return <LucideCpu size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function HeadphonesIcon({ size = 15, className }) {
  return <LucideHeadphones size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function RadioIcon({ size = 15, className }) {
  return <LucideRadio size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function SmartphoneIcon({ size = 15, className }) {
  return <LucideSmartphone size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function MonitorIcon({ size = 15, className }) {
  return <LucideMonitor size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function WatchIcon({ size = 15, className }) {
  return <LucideWatch size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function HardDriveIcon({ size = 15, className }) {
  return <LucideHardDrive size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function DiscIcon({ size = 15, className }) {
  return <LucideDisc3 size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function LayersIcon({ size = 15, className }) {
  return <LucideLayers size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function RepoIcon({ size = 15, className }) {
  return <LucideFolderGit2 size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function WrenchIcon({ size = 15, className }) {
  return <LucideWrench size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

export function MailIcon({ size = 15, className }) {
  return <LucideMail size={size} strokeWidth={STROKE} className={className} aria-hidden="true" />
}

const BRAND_MAP = {
  android: siAndroid,
  linux: siLinux,
  rust: siRust,
  github: siGithub,
  x: siX,
  spotify: siSpotify,
  kotlin: siKotlin,
  wearos: siWearos,
  telegram: siTelegram,
}

export function BrandIcon({ name, size = 13, className }) {
  if (name === 'windows') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <path d="M2 3.5 11.2 2.2V11.3H2V3.5ZM12.7 2 22 0.7V11.3H12.7V2ZM2 12.7H11.2V21.8L2 20.5V12.7ZM12.7 12.7H22V23.3L12.7 22V12.7Z" />
      </svg>
    )
  }

  const icon = BRAND_MAP[name]
  if (!icon) return null

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  )
}
