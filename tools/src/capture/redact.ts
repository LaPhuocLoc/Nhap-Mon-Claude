import { homedir, hostname as osHostname, userInfo } from 'node:os';

/**
 * Removes what must never reach a published transcript: home paths and login names,
 * email addresses, API keys and the machine's host name. Replacements are fixed
 * placeholders, so the result still reads naturally (`~/code/app`, `<email>`).
 * Idempotent: redacting a redacted text changes nothing.
 */
export type RedactOptions = {
  /** Machine name to hide; `null` = none. Default: `os.hostname()`. */
  hostname?: string | null;
  /**
   * Login names to hide as whole words. Default: the current login and the name of the home folder.
   * The home folder's own name is always added.
   */
  usernames?: string[];
  /** Home folder to hide, in any separator style and case; `null` = none. Default: `os.homedir()`. */
  home?: string | null;
};

const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Words that are also common names of things in a terminal: never treated as "the user's name". */
const COMMON_NAMES = new Set([
  'user', 'users', 'node', 'root', 'admin', 'administrator', 'test', 'tester', 'runner', 'ubuntu', 'docker',
  'build', 'dev', 'guest', 'default', 'public', 'shared', 'localhost', 'system', 'home', 'vagrant', 'pnpm', 'claude',
]);

// ---------- secrets ----------

const KEY_SHAPES: RegExp[] = [
  /sk-ant-[A-Za-z0-9_-]{8,}/g,
  /\bsk-[A-Za-z0-9_-]{20,}/g,
  /\bgh[pousr]_[A-Za-z0-9]{20,}/g,
  /\bgithub_pat_[A-Za-z0-9_]{20,}/g,
  /\bxox[abprs]-[A-Za-z0-9-]{10,}/g,
  /\bAKIA[0-9A-Z]{16}\b/g,
  /\bnpm_[A-Za-z0-9]{20,}/g,
  /\b(?:sk|rk|pk)_(?:live|test)_[A-Za-z0-9]{8,}/g,
  /\beyJ[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{5,}/g, // JWT
];
/** `scheme://user:password@host`: the password (and the user) go, the rest of the URL stays. */
const URL_USERINFO = /(\b[a-z][a-z0-9+.-]*:\/\/)[^/\s:@]+:[^/\s@]+@/gi;
/** `?token=…&sig=…`: the value of a secret-looking query parameter. */
const SECRET_QUERY =
  /(?<=[?&])((?:api[_-]?key|access[_-]?token|auth[_-]?token|key|token|secret|password|passwd|sig|signature|auth)=)[^&\s#"'<>]+/gi;
const BEARER = /\b(Bearer\s+)[A-Za-z0-9._~+/=-]{16,}/gi;

/**
 * `NAME = value` where NAME ends in api key / secret / token / password …. Needs a long value
 * (>= 8 characters), so prose such as "token: 4096" or "tokens: 1200" is left alone.
 */
const ASSIGNED_SECRET = new RegExp(
  '\\b((?:[A-Za-z0-9]+[_-])*(?:api[_-]?key|access[_-]?key|secret[_-]?key|private[_-]?key|client[_-]?secret|' +
    'auth[_-]?token|access[_-]?token|secret|token|passwd|password|pwd)' +
    '(?![A-Za-z0-9_])["\']?\\s*[=:]\\s*)' +
    '(?:"([^"\\n]{4,})"|\'([^\'\\n]{4,})\'|([A-Za-z0-9_\\-./+=~]{8,}))',
  'gi',
);

// ---------- personal paths ----------

// A name may hold spaces and diacritics (`Nguyễn Văn A`) and nothing marks where it ends, so three shapes:
// followed by a separator or `>` (any words), capitalised words (also at end of line), or one plain word.
const NAME_CH = '[^\\s\\\\/:*?"<>|]';
const WIN_USER = new RegExp(
  '[A-Za-z]:(?:\\\\{1,2}|/)[Uu][Ss][Ee][Rr][Ss](?:\\\\{1,2}|/)' +
    `(?:[^\\\\/:*?"<>|\\r\\n]+(?=[\\\\/>])|\\p{Lu}${NAME_CH}*(?: \\p{Lu}${NAME_CH}*)*|${NAME_CH}+)`,
  'gu',
);
const WSL_USER = /\/mnt\/[a-z]\/Users\/[^/\s]+/gi;
const POSIX_USER =
  /(?<![\w.~-])\/(?:Users|home)\/[^/\s:"'<>|*?\\]+(?: \p{Lu}[^/\s:"'<>|*?\\]*)*(?=[/\s"'):;,>]|$)/gmu;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

export function redact(text: string, options: RedactOptions = {}): string {
  let s = text;

  // The machine's own home first: its exact text, in any separator style and case, however odd the name is.
  const home = options.home === undefined ? safeHome() : options.home;
  const homeRe = home ? homeRegex(home) : null;
  if (homeRe) s = s.replace(homeRe, '~');

  s = s.replace(URL_USERINFO, '$1<user>:<redacted>@');
  for (const re of KEY_SHAPES) s = s.replace(re, '<redacted>');
  s = s.replace(BEARER, '$1<redacted>');
  s = s.replace(SECRET_QUERY, '$1<redacted>');
  s = s.replace(ASSIGNED_SECRET, (_m, head: string, dq?: string, sq?: string) =>
    dq !== undefined ? `${head}"<redacted>"` : sq !== undefined ? `${head}'<redacted>'` : `${head}<redacted>`,
  );

  s = s.replace(WIN_USER, '~').replace(WSL_USER, '~').replace(POSIX_USER, '~');

  s = s.replace(EMAIL, (m) => (m.startsWith('git@') || /^[^@]*@\d/.test(m) ? m : '<email>'));

  const host = options.hostname === undefined ? safeHostname() : options.hostname;
  for (const name of hostNames(host)) {
    s = s.replace(new RegExp(`(?<![\\p{L}\\p{N}_-])${escapeRe(name)}(?![\\p{L}\\p{N}_-])`, 'giu'), '<host>');
  }

  const users = [...(options.usernames ?? safeUsernames()), ...(home ? [homeName(home)] : [])];
  for (const u of users) {
    if (u.length < 3 || COMMON_NAMES.has(u.toLowerCase())) continue;
    s = s.replace(new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRe(u)}(?![\\p{L}\\p{N}_])`, 'gu'), '<user>');
  }
  return s;
}

const homeName = (home: string): string => home.split(/[\\/]+/).filter(Boolean).pop() ?? '';

/** The home folder as a pattern: `/` or `\` or `\\` between parts, a space may be `\ ` or `%20`, any case. */
function homeRegex(home: string): RegExp | null {
  const parts = home.split(/[\\/]+/).filter(Boolean);
  if (parts.length === 0) return null;
  const part = (p: string): string => escapeRe(p).replace(/ /g, '(?:\\\\ |%20| )');
  const lead = /^[\\/]/.test(home) ? '/' : '';
  return new RegExp(
    `(?<![\\p{L}\\p{N}_~-])${lead}${parts.map(part).join('(?:\\\\{1,2}|/)')}(?![\\p{L}\\p{N}_-])`,
    'giu',
  );
}

function safeHome(): string | null {
  try {
    return homedir();
  } catch {
    return null;
  }
}

/** Full host name and the part before the first dot, longest first; never `localhost` or tiny names. */
function hostNames(host: string | null): string[] {
  if (!host) return [];
  const names = new Set([host, host.split('.')[0]!]);
  return [...names]
    .filter((n) => n.length >= 3 && n.toLowerCase() !== 'localhost')
    .sort((a, b) => b.length - a.length);
}

function safeHostname(): string | null {
  try {
    return osHostname();
  } catch {
    return null;
  }
}

function safeUsernames(): string[] {
  try {
    return [userInfo().username];
  } catch {
    return [];
  }
}
