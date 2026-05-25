/**
 * Microsoft Graph email sender (app-only, client credentials flow).
 *
 * Requires an Entra ID app registration with `Mail.Send` application permission
 * granted by an admin. Mail is sent on behalf of the EMAIL_FROM mailbox.
 */

type GraphRecipient = { emailAddress: { address: string; name?: string } };

type GraphMessage = {
  subject: string;
  body: { contentType: 'HTML' | 'Text'; content: string };
  toRecipients: GraphRecipient[];
  replyTo?: GraphRecipient[];
  attachments?: Array<{
    '@odata.type': '#microsoft.graph.fileAttachment';
    name: string;
    contentType: string;
    contentId?: string;
    isInline?: boolean;
    contentBytes: string;
  }>;
};

type SendMailInput = {
  to: string;
  subject: string;
  html: string;
  replyTo?: { address: string; name?: string };
  inlineImages?: Array<{ contentId: string; contentType: string; contentBytes: string; name: string }>;
};

type TokenCache = { token: string; expiresAt: number } | null;
let tokenCache: TokenCache = null;

function requiredEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing environment variable: ${name}`);
  return v;
}

async function getAccessToken(): Promise<string> {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 60_000) {
    return tokenCache.token;
  }

  const tenant = requiredEnv('AZURE_EMAIL_TENANT_ID');
  const clientId = requiredEnv('AZURE_EMAIL_CLIENT_ID');
  const clientSecret = requiredEnv('AZURE_EMAIL_CLIENT_SECRET');

  const body = new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: clientId,
    client_secret: clientSecret,
    scope: 'https://graph.microsoft.com/.default',
  });

  const res = await fetch(`https://login.microsoftonline.com/${tenant}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Token request failed (${res.status}): ${text}`);
  }

  const json = (await res.json()) as { access_token: string; expires_in: number };
  tokenCache = {
    token: json.access_token,
    expiresAt: Date.now() + json.expires_in * 1000,
  };
  return json.access_token;
}

export async function sendMail(input: SendMailInput): Promise<void> {
  const from = requiredEnv('EMAIL_FROM');
  const fromName = process.env.EMAIL_FROM_NAME;

  const token = await getAccessToken();

  const message: GraphMessage = {
    subject: input.subject,
    body: { contentType: 'HTML', content: input.html },
    toRecipients: [{ emailAddress: { address: input.to } }],
  };

  if (input.replyTo) {
    message.replyTo = [{ emailAddress: { address: input.replyTo.address, name: input.replyTo.name } }];
  }

  if (input.inlineImages?.length) {
    message.attachments = input.inlineImages.map((img) => ({
      '@odata.type': '#microsoft.graph.fileAttachment',
      name: img.name,
      contentType: img.contentType,
      contentId: img.contentId,
      isInline: true,
      contentBytes: img.contentBytes,
    }));
  }

  const url = `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(from)}/sendMail`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message, saveToSentItems: true }),
  });

  if (!res.ok && res.status !== 202) {
    const text = await res.text();
    throw new Error(`sendMail failed (${res.status}): ${text}`);
  }

  // fromName is informational only — Graph uses the mailbox display name.
  void fromName;
}
