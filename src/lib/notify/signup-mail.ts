// The sign-up notice holds no one's details: only that an application came in and where to
// approve it. Names and addresses stay on the site, behind the operators' sign-in.

type Env = Record<string, string | undefined>;

// The Gmail account that sends, its app password, and who receives (comma-separated). All three
// live only in the deployment's settings, never in the repository.
export function signupMailSettings(env: Env) {
  const user = env.SIGNUP_MAIL_USER?.trim();
  const password = env.SIGNUP_MAIL_PASSWORD?.replace(/\s/g, '');
  const to = (env.SIGNUP_MAIL_TO ?? '')
    .split(',')
    .map((address) => address.trim())
    .filter(Boolean);
  if (!user || !password || to.length === 0) return null;
  return { user, password, to };
}

export function signupMail({ siteUrl, at }: { siteUrl: URL; at: Date }) {
  const link = new URL('/ko/admin/members?role=applicant', siteUrl).toString();
  const when = at.toLocaleString('ko-KR', {
    timeZone: 'Asia/Seoul',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  return {
    subject: '[RISE CREW] 새 가입 신청이 들어왔습니다',
    text: `홈페이지에 새 가입 신청이 들어왔습니다 (${when}).\n\n회원 관리에서 확인하고 권한을 주세요.\n${link}\n`,
  };
}
