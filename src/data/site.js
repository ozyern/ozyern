export const PROFILE = {
  name: 'Aditya Jha',
  handle: '@ozyern',
  monogram: 'ozyern',
  role: 'Systems & Audio Engineer',
  location: 'India · IST +5:30',
  email: 'ozyern.dev@gmail.com',
  intro:
    'I port ColorOS to Snapdragon 888 hardware, maintain the official BakaSU Feather Kernel and a Rust recovery for OnePlus 9 & 9 Pro, and build Exhale across Android, Windows, and Wear OS.',
  aside:
    'Everything I ship ends up named after a Sabrina Carpenter track — Feather, Espresso, BrinaOS, BrinaCam.',
}

export const NAV_LINKS = [
  { href: '/about', id: 'about', route: '/about', label: 'about', heroWord: 'effortless', tag: 'aditya jha' },
  { href: '/work', id: 'work', route: '/work', label: 'work', heroWord: 'tactile', tag: '04 artifacts' },
  { href: '#contact', id: 'contact', route: null, label: 'connect', heroWord: 'resilient', tag: '@ozyern' },
]

export const HERO_CUTOUTS = [
  {
    id: 'cutout-exhale',
    side: 'left',
    label: 'EXHALE',
    sub: '24-BIT FLAC · 9,713 DLs',
    tilt: -8,
    variant: 'vinyl',
  },
  {
    id: 'cutout-sm8350',
    side: 'left',
    label: 'SM8350',
    sub: 'lemonade / lemonadep',
    tilt: 6,
    variant: 'tag',
  },
  {
    id: 'cutout-bakasu',
    side: 'right',
    label: 'BAKASU',
    sub: 'Official Feather Kernel',
    tilt: 8,
    variant: 'stamp',
  },
  {
    id: 'cutout-coloros',
    side: 'right',
    label: 'COLOROS 17',
    sub: 'SELinux 30.0 · brina.sh',
    tilt: -6,
    variant: 'tape',
  },
]

export const COLLAGE_ITEMS = [
  {
    id: 'c-exhale-connect',
    col: 'left',
    tilt: -2.4,
    speed: -34,
    kicker: 'UDP 47824 · TCP 47823',
    title: 'Exhale Connect Handoff',
    detail: 'Phone, Windows libmpv & Wear OS synced at exact millisecond position.',
    accent: 'amber',
    previewKind: 'connect',
  },
  {
    id: 'c-openflac',
    col: 'right',
    tilt: 2.1,
    speed: 28,
    kicker: 'ANDROID · WEAR OS',
    title: '4-Range Lossless & Watch Speaker',
    detail: 'OpenFLAC catalogue, synced/romanized lyrics, frosted glass controls.',
    accent: 'rose',
    previewKind: 'wave',
  },
  {
    id: 'c-brina-erofs',
    col: 'left',
    tilt: 1.8,
    speed: -22,
    kicker: 'brina.sh · caffeine.sh',
    title: 'ColorOS 16 / 17 Automated Porting',
    detail: 'erofs extraction, smali patching, DDR4/DDR5 XBL safety verification.',
    accent: 'sky',
    previewKind: 'terminal',
  },
  {
    id: 'c-feather-bpf',
    col: 'right',
    tilt: -2.2,
    speed: 36,
    kicker: 'FEATHER_A17 · ONEPLUS 9 / 9 PRO',
    title: 'Official BakaSU Kernel',
    detail: 'Linux 5.4 + SUSFS v2.4.0 + bpf_get_netns_cookie backports + TCP BBR.',
    accent: 'red',
    previewKind: 'kernel',
  },
  {
    id: 'c-brina-recovery',
    col: 'left',
    tilt: -1.6,
    speed: -28,
    kicker: 'RUST · AARCH64 · API 30',
    title: 'Brina Recovery in boot.img',
    detail: 'Packed by brina-pack into LZ4-legacy ramdisk with OnePlus 9 Pro haptics.',
    accent: 'violet',
    previewKind: 'recovery',
  },
  {
    id: 'c-hyperos',
    col: 'right',
    tilt: 2.5,
    speed: 22,
    kicker: 'DISPLAY FIX · HYPEROS PORT',
    title: '60Hz LCD Fix & zygote64 Bridge',
    detail: '--display-fix ADFR off & HyperOS 3 super.img builds on BrinaOS vendor.',
    accent: 'emerald',
    previewKind: 'badge',
  },
]

export const BELIEF_NOTES = [
  {
    id: 'clarity',
    variant: 'lined',
    eyebrow: '01 · SOUND',
    text: 'Software should feel effortless.',
  },
  {
    id: 'power',
    variant: 'grid',
    eyebrow: '02 · HARDWARE',
    text: 'Build for the hardware you hold.',
  },
  {
    id: 'craft',
    variant: 'kraft',
    eyebrow: '03 · CRAFT',
    text: 'Sweat the last 5%.',
  },
]

export const FLAGSHIPS = [
  {
    id: 'exhale',
    artifactType: 'wristband',
    index: '01',
    name: 'Exhale',
    version: 'v1.0.601',
    period: '2025 — 2026',
    serial: 'EXH-601 · MULTI-DEVICE',
    tilt: '-1.6deg',
    badges: ['Android · Windows · Wear OS', '9,713 downloads · 46★'],
    thesis:
      'Open-source music player syncing one library, live lyrics, and Wi-Fi playback handoffs across phone, desktop, and watch.',
    highlights: [
      'Exhale Connect pairs Android & Windows over local Wi-Fi (UDP 47824 / TCP 47823) for remote control, synced timed/romanized lyrics, and millisecond queue handoff.',
      'Bundled Wear OS companion mirrors now-playing, volume, and lyrics via Data Layer and streams audio directly as an independent watch speaker.',
      'Windows runs libmpv + WASAPI exclusive + HDMI Dolby Atmos and 2160p lyric videos; Android adds 4-range Hi-Res lossless, OpenFLAC, and frosted glass UI.',
    ],
    stack: 'Kotlin · KMP / Compose · libmpv · Media3 · Wear OS',
    links: [
      { label: 'GitHub', href: 'https://github.com/ozyern/exhale' },
      { label: 'exhale.ozyern.me', href: 'https://exhale.ozyern.me/' },
    ],
  },
  {
    id: 'brinaos',
    artifactType: 'hangtag',
    index: '02',
    name: 'BrinaOS',
    version: 'SM8350 / SM8250',
    period: '2025 — 2026',
    serial: 'BRN-8350 · PORT KIT',
    tilt: '1.8deg',
    badges: ['ColorOS 16 / 17 Porting', 'OnePlus 8/9 & Find X3 · 12★'],
    thesis:
      'Automated Bash & Python porting toolkit bringing ColorOS 16, OxygenOS 16, and Realme UI 7 to Snapdragon 865, 870, and 888 phones.',
    highlights: [
      'brina.sh & caffeine.sh automate erofs extraction, smali patching, OTA packaging, and DDR4/DDR5 XBL safety verification against OOS14 bases.',
      'Experimental Android 17 / ColorOS 17 bring-up adds SELinux 30.0 mapping, ueventd.rc bridges, qspmhal seccomp, and Wi-Fi RRO fixes.',
      'Ships Feather Engine SurfaceFlinger/Adreno/ART tuning plus --display-fix (60 Hz lock, vivid color mode, ADFR off) for replacement LCD panels.',
    ],
    stack: 'Bash · Python · Smali · erofs',
    links: [
      { label: 'GitHub', href: 'https://github.com/ozyern/BrinaOS' },
      { label: 'ozyern.me', href: 'https://ozyern.me/' },
    ],
  },
  {
    id: 'feather',
    artifactType: 'ticket',
    index: '03',
    name: 'Feather Kernel',
    version: 'v1.5',
    period: '2025 — 2026',
    serial: 'ROW H0 · SEAT L5.4',
    tilt: '-1.2deg',
    badges: ['Official BakaSU Kernel', 'OnePlus 9 / 9 Pro (lemonade / lemonadep)'],
    thesis:
      'Official BakaSU Linux 5.4 kernel for OnePlus 9 and OnePlus 9 Pro (lemonade / lemonadep), booting Android 16 & 17 system images on an Android 11–14 vendor.',
    highlights: [
      'Ships official BakaSU kernel root alongside SUSFS v2.4.0, TCP BBR congestion control, power-efficient workqueues, fastboot-boot hooks, and AnyKernel3 packaging.',
      'Backports BPF socket & cgroup helpers (bpf_get_netns_cookie) required by Android 17 netd behind a dedicated FEATHER_A17 configuration.',
    ],
    stack: 'C · ARM64 ASM · Linux 5.4 · BakaSU · SUSFS v2.4.0 · 6★',
    links: [
      { label: 'GitHub', href: 'https://github.com/ozyern/feather-kernel-sm8350' },
    ],
  },
  {
    id: 'brina-recovery',
    artifactType: 'crt',
    index: '04',
    name: 'Brina Recovery',
    version: 'Beta',
    period: '2026',
    serial: 'REC-AARCH64 · API 30',
    tilt: '1.5deg',
    badges: ['Rust · aarch64 (API 30)', 'SM8350 Boot Ramdisk'],
    thesis:
      'Touch recovery written in Rust for OnePlus 9 / 9 Pro and packed directly into the SM8350 boot.img ramdisk alongside Feather Kernel.',
    highlights: [
      'Built via cargo-ndk (NDK r29) and packed by brina-pack into an LZ4-legacy boot ramdisk for devices without a dedicated recovery partition.',
      'Adapted from Skyward with ColorOS visual styling, OnePlus 9 Pro haptics, root ADB, sideload fixes, and an English-only codebase.',
    ],
    stack: 'Rust · cargo-ndk · magiskboot · GPL-3.0',
    links: [
      { label: 'GitHub', href: 'https://github.com/ozyern/brina-recovery-sm8350' },
    ],
  },
]

export const CUTTING_MAT_ITEMS = [
  {
    id: 'mat-exhale',
    title: 'Exhale v1.0.601',
    subtitle: 'Phone ↔ PC ↔ Watch',
    badge: '9,713 Downloads',
    body: 'Exhale Connect UDP 47824 / TCP 47823 millisecond sync, OpenFLAC & 2160p lyric videos.',
    tone: 'exhale',
    x: 24,
    y: 34,
    rotate: -3.2,
  },
  {
    id: 'mat-feather',
    title: 'Feather Kernel',
    subtitle: 'Official BakaSU Kernel',
    badge: 'OnePlus 9 / 9 Pro',
    body: 'Linux 5.4 · SUSFS v2.4.0 · TCP BBR · FEATHER_A17 BPF backports for lemonade/p.',
    tone: 'feather',
    x: 278,
    y: 20,
    rotate: 2.1,
  },
  {
    id: 'mat-brinaos',
    title: 'BrinaOS Toolkit',
    subtitle: 'ColorOS 16 / 17 Porting',
    badge: 'SM8350 / SM8250',
    body: 'brina.sh + caffeine.sh automation, DDR4/DDR5 XBL safety, Feather Engine tuning.',
    tone: 'brinaos',
    x: 526,
    y: 40,
    rotate: -2.4,
  },
  {
    id: 'mat-recovery',
    title: 'Brina Recovery',
    subtitle: 'Rust Touch Recovery',
    badge: 'boot.img Ramdisk',
    body: 'aarch64 API 30 via cargo-ndk + brina-pack LZ4-legacy + OnePlus 9 Pro haptics.',
    tone: 'recovery',
    x: 42,
    y: 238,
    rotate: 2.8,
  },
  {
    id: 'mat-op9p',
    title: 'OnePlus 9 Pro',
    subtitle: 'lemonadep · SM8350',
    badge: 'TEST HARDWARE',
    body: 'Daily "Feather" testbench running ColorOS 17 ports, BakaSU & Rust recovery.',
    tone: 'polaroid',
    x: 294,
    y: 226,
    rotate: -1.8,
  },
  {
    id: 'mat-op13',
    title: 'OnePlus 13',
    subtitle: '"Espresso" · Daily Driver',
    badge: 'COLOROS 17',
    body: 'Reference proportions for BrinaCam UI and Exhale mobile frosted player testing.',
    tone: 'polaroid',
    x: 530,
    y: 242,
    rotate: 3.1,
  },
  {
    id: 'mat-scar',
    title: 'ROG Strix SCAR 16',
    subtitle: '2025 Workstation',
    badge: 'UBUNTU + RTX 5070',
    body: 'Ubuntu bash kernel/ROM builds + Windows 11 WASAPI Atmos & DLSS tuning.',
    tone: 'dark',
    x: 162,
    y: 410,
    rotate: -2.2,
  },
  {
    id: 'mat-sabrina',
    title: 'Naming Easter Egg',
    subtitle: 'Sabrina Carpenter Tracks',
    badge: 'SHORT N SWEET',
    body: 'Feather · Espresso · BrinaOS · BrinaCam — tracked down to sabrina.ozyern.me.',
    tone: 'sticker',
    x: 432,
    y: 418,
    rotate: 2.5,
  },
]

export const ABOUT_MODAL = {
  title: 'Aditya Jha · @ozyern',
  tagline: 'Systems, ROMs & audio tools crafted close to the hardware.',
  stickyTitle: "I'm a systems & audio engineer, but also...",
  stickyLines: [
    'a ColorOS porter for Snapdragon 888',
    'maintainer of official BakaSU Feather Kernel',
    'a Rust boot-ramdisk tinkerer',
    'an Exhale Hi-Res audio builder',
    'a Sabrina Carpenter track-namer',
  ],
  cards: [
    {
      heading: 'What I optimize for',
      items: ['Zero-jitter 60/120Hz UI', 'Clean vendor/kernel shims', 'Lossless multi-device sync'],
    },
    {
      heading: 'Daily Bench',
      items: ['ROG Strix SCAR 16 (2025) · Ubuntu + Win11', 'OnePlus 13 ("Espresso")', 'OnePlus 9 Pro ("lemonadep")'],
    },
  ],
}

export const TECH_MARQUEE = [
  'OnePlus 9 / 9 Pro',
  'Official BakaSU Kernel',
  'ColorOS 17',
  'Exhale v1.0.601',
  'Hi-Res Lossless',
  'SUSFS v2.4.0',
  'Rust Recovery',
  'SM8350 / SM8250',
  'UDP 47824 · TCP 47823',
  'Night Owl',
  'Sabrina Carpenter Naming',
]

export const ARCHIVE = [
  {
    name: 'HyperOS_lemonadep',
    stack: 'Python · Shell · PowerShell',
    tag: 'SUPER.IMG',
    summary:
      'Fastboot super.img builder booting HyperOS 3 atop BrinaOS ColorOS 16 vendor chains with the zygote64 abilist32 fix.',
    href: 'https://github.com/ozyern/HyperOS_lemonadep',
    linkLabel: 'GitHub',
  },
  {
    name: 'ReVork',
    stack: 'HTML · Tailwind · Community',
    tag: 'WEB PORTAL',
    summary:
      'ROM and recovery portal (ozyern.me) for OnePlus 8 & 9 series builds, backed by a ~430-member Telegram community.',
    href: 'https://ozyern.me/',
    linkLabel: 'ozyern.me',
  },
  {
    name: 'BrinaCam',
    stack: 'Kotlin · Compose · CameraX',
    tag: 'CAMERA APP',
    summary:
      'Android 10+ camera client shaped to OnePlus 13 proportions with Photo, Video, Hi-Res, Master, and Night modes.',
    href: 'https://github.com/ozyern/BrinaCam',
    linkLabel: 'GitHub',
  },
  {
    name: 'Evolution',
    stack: 'Kotlin · Android',
    tag: 'OTA TOOL',
    summary:
      'OPPO, OnePlus, and realme OTA fetcher for skipping staged rollout queues and pulling China ROM packages cleanly.',
    href: 'https://github.com/ozyern/evolution',
    linkLabel: 'GitHub',
  },
  {
    name: 'BrinaGram',
    stack: 'Java · Android',
    tag: 'CLIENT FORK',
    summary:
      'Modified Telegram Android client with frosted bottom tabs, finger-tracking popup menus, and photo-tinted profiles.',
    href: 'https://github.com/ozyern/brinagram',
    linkLabel: 'GitHub',
  },
  {
    name: 'sabrina.ozyern.me',
    stack: 'HTML · CSS · JS · Python',
    tag: 'ARCHIVE SITE',
    summary:
      'Zero-framework Sabrina Carpenter archive with a 615-photo WebP gallery and 6-era discography; reached Foundation Media Partners.',
    href: 'https://sabrina.ozyern.me/',
    linkLabel: 'sabrina.ozyern.me',
  },
  {
    name: 'VIctory-NVIDIA',
    stack: 'RTX Tuning · Fork',
    tag: 'GPU MOD',
    summary:
      'Xbox Series compatibility layer tuned for NVIDIA RTX GPUs with 1440p DLSS, 2x–6x frame generation (RTX 5070), and F1/F3 overlays.',
    href: 'https://github.com/ozyern/VIctory-NVIDIA',
    linkLabel: 'GitHub',
  },
  {
    name: 'vicious & skin',
    stack: 'Chromium · Launcher3',
    tag: 'BROWSER / UI',
    summary:
      'Stripped-down privacy fork of Chromium (vicious) and an Android 16 Launcher3 / Lawnchair branch (skin.ozyern.me).',
    href: 'https://github.com/ozyern/vicious',
    linkLabel: 'GitHub',
  },
]

export const SPECS = [
  {
    label: 'Workstation',
    value: 'ROG Strix SCAR 16 (2025)',
    detail: 'Ubuntu + bash for ROM & kernel builds · Windows 11 + RTX 5070',
  },
  {
    label: 'Daily Driver',
    value: 'OnePlus 13 ("Espresso")',
    detail: 'Stock ColorOS 17',
  },
  {
    label: 'Test Hardware',
    value: 'OnePlus 9 Pro (lemonadep)',
    detail: 'Snapdragon 888 (SM8350) · "Feather" ROM, kernel & recovery',
  },
  {
    label: 'Core Stack',
    value: 'Kotlin · C · Rust · Bash',
    detail: 'Compose / KMP · Linux 5.4 / BPF · Android NDK · Python · React',
  },
]

export const INTEREST_OPTIONS = [
  { id: 'roms', label: 'Custom Android ROMs & kernels', defaultChecked: true },
  { id: 'audio', label: 'Cross-platform audio / UI apps', defaultChecked: false },
  { id: 'collabs', label: 'Ambitious indie collabs', defaultChecked: false },
]

export const SOCIALS = [
  { label: 'GitHub', value: '@ozyern', href: 'https://github.com/ozyern' },
  { label: 'X', value: '@iozyern', href: 'https://x.com/iozyern' },
  { label: 'Telegram', value: '@ozyern', href: 'https://t.me/ozyern' },
  {
    label: 'Spotify',
    value: 'profile',
    href: 'https://open.spotify.com/user/31hf7vddxmc4nepqpdclkr74r2am',
  },
]
