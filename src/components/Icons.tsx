import type { ReactElement, SVGProps } from 'react'

export type IconName = 'home' | 'certificate' | 'review' | 'write' | 'listen' | 'speak' | 'read' | 'journey' | 'dictionary' | 'progress' | 'exam' | 'profile' | 'speak-out' | 'star'

const paths: Record<IconName, ReactElement> = {
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5.5 9.5V21h13V9.5" /><path d="M10 21v-6h4v6" /></>,
  certificate: <><path d="M5 3h11l3 3v15H5z" /><path d="M16 3v4h3" /><circle cx="12" cy="13" r="3" /><path d="m10.5 16-1 5 2.5-1.3L14.5 21l-1-5" /></>,
  review: <><path d="M4 12a8 8 0 1 1 2.3 5.6" /><path d="M4 18v-5h5" /></>,
  write: <><path d="m4 20 4.2-1 11-11a2.1 2.1 0 0 0-3-3l-11 11z" /><path d="m14.5 7 2.5 2.5" /><path d="M4 20h16" /></>,
  listen: <><path d="M4 10v4" /><path d="M8 7v10" /><path d="M12 4v16" /><path d="M16 8v8" /><path d="M20 10v4" /></>,
  speak: <><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 9a4 4 0 0 1 0 6" /><path d="M18.5 6.5a7.5 7.5 0 0 1 0 11" /></>,
  read: <><path d="M12 6c-2-1.5-5-2-9-1v14c4-1 7-.5 9 1 2-1.5 5-2 9-1V5c-4-1-7-.5-9 1z" /><path d="M12 6v14" /></>,
  journey: <><path d="M3 18c4-9 8-9 11-4 2 3 4 2 7-3" /><circle cx="3" cy="18" r="1.5" /><circle cx="21" cy="11" r="1.5" /><path d="M14 14V8h5" /></>,
  dictionary: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /><path d="M8 8h5M8 11h3" /></>,
  progress: <><path d="M4 20V11" /><path d="M10 20V4" /><path d="M16 20v-7" /><path d="M22 20H2" /></>,
  exam: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="m9 9 2 2 4-4" /><path d="M9 14h6" /></>,
  profile: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="9" r="3" /><path d="M6 19a6 6 0 0 1 12 0" /></>,
  'speak-out': <><path d="M4 9v6h4l5 4V5L8 9z" /><path d="m17 9 5 6M22 9l-5 6" /></>,
  star: <path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.3-5.5-3-5.5 3 1-6.3L3 9.7l6.2-.9z" />
}

export function Icon({ name, size = 20, ...props }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      {paths[name]}
    </svg>
  )
}
