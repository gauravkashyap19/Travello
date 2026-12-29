const paths = {
  ArrowRight: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
  CalendarDays: <><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/></>,
  ChevronDown: <path d="m6 9 6 6 6-6"/>,
  Compass: <><circle cx="12" cy="12" r="9"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3 6.3-2.1Z"/></>,
  Heart: <path d="M20.8 8.8c0 4.5-8.8 10.2-8.8 10.2S3.2 13.3 3.2 8.8A4.6 4.6 0 0 1 12 6.1a4.6 4.6 0 0 1 8.8 2.7Z"/>,
  MapPin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  Menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  Search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.2 4.2"/></>,
  ShieldCheck: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
  Sparkles: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z"/><path d="m19 14 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14ZM5 2l.8 2.2L8 5l-2.2.8L5 8l-.8-2.2L2 5l2.2-.8L5 2Z"/></>,
  Star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>,
  Users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.2a4 4 0 0 1 0 7.6"/></>,
  X: <><path d="m18 6-12 12M6 6l12 12"/></>,
}

export function Icon({ name, size = 24, strokeWidth = 1.8, fill = 'none', className, ...props }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name] || paths.Sparkles}{fill !== 'none' && <title>{name}</title>}</svg>
}

export const ArrowRight = props => <Icon name="ArrowRight" {...props}/>
export const CalendarDays = props => <Icon name="CalendarDays" {...props}/>
export const ChevronDown = props => <Icon name="ChevronDown" {...props}/>
export const Compass = props => <Icon name="Compass" {...props}/>
export const Heart = props => <Icon name="Heart" {...props}/>
export const MapPin = props => <Icon name="MapPin" {...props}/>
export const Menu = props => <Icon name="Menu" {...props}/>
export const Search = props => <Icon name="Search" {...props}/>
export const ShieldCheck = props => <Icon name="ShieldCheck" {...props}/>
export const Sparkles = props => <Icon name="Sparkles" {...props}/>
export const Star = props => <Icon name="Star" {...props}/>
export const Users = props => <Icon name="Users" {...props}/>
export const X = props => <Icon name="X" {...props}/>
