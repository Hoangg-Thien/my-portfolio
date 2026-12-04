import { useContent } from '@/i18n'

/** Small initials badge used as the logo in the header. */
export default function Avatar() {
  const { profile } = useContent()
  return (
    <div
      role="img"
      aria-label={profile.fullName}
      className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container inline-flex items-center justify-center shrink-0"
    >
      <span className="font-headline text-label-md">{profile.initials}</span>
    </div>
  )
}
