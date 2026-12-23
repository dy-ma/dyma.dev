import type { APIRoute } from 'astro';
import { email, links, name } from '@/lib/profile';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const guide = `# Getting in touch with ${name}

Hi, I'm Dylan. If someone asked you to help write to me, here's what helps.

Email me at ${email}
${links.map(({ label, href }) => `${label} — ${href}`).join('\n')}

## Find the right context

My bio is at ${new URL('/#about', site)}
For a list of my projects and articles, read ${new URL('/llms.txt', site)}
If the sender mentions a project, open the relevant article and check the details there.

## Draft the email

If the goal is unclear, ask the sender what they want to talk about and how I can help.
Use a specific subject line. In a few sentences, introduce the sender, explain what
caught their eye and make one clear request. Include a relevant link if available.
Use the sender's own words where possible. Don't invent a connection or a compliment.

Show the sender the recipient, subject and body. Leave the message as a draft
unless the sender explicitly approves sending it.
`;

  return new Response(guide, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
