// Profily webu na sociálnych sieťach (číselná adresa stránky na Facebooku je trvalá, presmeruje na jej profil)
import { KANAL } from './videa';

export const SIETE: { nazov: string; url: string; ikona: string }[] = [
  { nazov: 'Facebook', url: 'https://www.facebook.com/1497946563407844', ikona: '<path d="M14 21v-7.5h3l.5-3.5H14V8c0-1.1.5-2 2-2h1.7V3.2C17.2 3.1 16.3 3 15.3 3 12.6 3 11 4.6 11 7.5V10H8v3.5h3V21"/>' },
  { nazov: 'Instagram', url: 'https://www.instagram.com/mestovcislach/', ikona: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6"/>' },
  { nazov: 'YouTube', url: KANAL, ikona: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10.2 9.2 4.8 2.8-4.8 2.8z"/>' },
];
