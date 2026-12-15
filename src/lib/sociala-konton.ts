/**
 * Jobbcoach.ai:s sociala konton, en adress per konto.
 *
 * Foten, Om oss och schemat (Organization sameAs) läser härifrån, så att
 * länken och schemat aldrig pekar på olika sidor. Ägarens besked 2026-11-22:
 * Facebook-sidan är facebook.com/jobbcoachai. Ägarens besked 2026-12-15:
 * YouTube-kanalen @jobbcoach läggs till; något konto på X finns inte.
 */

export const FACEBOOK_URL = 'https://www.facebook.com/jobbcoachai'
export const INSTAGRAM_URL = 'https://www.instagram.com/jobbcoach.ai'
export const YOUTUBE_URL = 'https://www.youtube.com/@jobbcoach'

/**
 * Kontona som finns, för sameAs i schemat (startsidan, Om oss och
 * artiklarnas utgivare). Något konto på LinkedIn eller X finns inte, så de
 * adresserna står inte här.
 */
export const SOCIALA_KONTON: string[] = [FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL]
