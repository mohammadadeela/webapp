type DemoJob = Record<string, any>;

const PREFIX = 'aiwebvideo_static_demo_v2_';
const now = new Date().toISOString();
const previewImage = '/aiwebvideo/demo-assets/aiwebvideo-card.jpg';

const demoUser = {
  id: 'usr-demo-admin',
  email: 'demo@aiwebvideo.com',
  plan: 'agency',
  creditsBalance: 860,
  isAdmin: true,
  accountStatus: 'active',
};

const initialUsers = [
  { id: 'usr-demo-admin', email: 'demo@aiwebvideo.com', plan: 'agency', credits_balance: 860, credits_used: 284, account_status: 'active', is_admin: true, job_count: 14, completed_jobs: 12, created_at: '2026-01-14T10:00:00.000Z' },
  { id: 'usr-2', email: 'studio@northstar.co', plan: 'pro', credits_balance: 245, credits_used: 182, account_status: 'active', is_admin: false, job_count: 8, completed_jobs: 7, created_at: '2026-03-08T12:20:00.000Z' },
  { id: 'usr-3', email: 'marketing@lucerne.ps', plan: 'creator', credits_balance: 96, credits_used: 120, account_status: 'active', is_admin: false, job_count: 5, completed_jobs: 5, created_at: '2026-04-23T08:10:00.000Z' },
  { id: 'usr-4', email: 'team@beytak.ps', plan: 'free', credits_balance: 18, credits_used: 24, account_status: 'active', is_admin: false, job_count: 2, completed_jobs: 1, created_at: '2026-07-11T15:45:00.000Z' },
];

function storyboard(title: string) {
  return {
    concept: `${title} — fast product story`,
    vibe: 'Cinematic, clear and conversion focused',
    ideas: ['Product-led opening', 'Real page interaction', 'Strong final call to action'],
    scenes: [
      { sceneNumber: 1, durationSeconds: 4, sceneType: 'hook', shotDescription: 'Open on the brand and strongest page', onScreenCopy: 'Turn your website into motion', transition: 'Camera push' },
      { sceneNumber: 2, durationSeconds: 8, sceneType: 'feature', shotDescription: 'Move through product and feature pages', onScreenCopy: 'Show every important experience', transition: 'Smooth page morph' },
      { sceneNumber: 3, durationSeconds: 8, sceneType: 'interaction', shotDescription: 'Highlight key interactions and outcomes', onScreenCopy: 'From real pages to campaign content', transition: 'Timeline wipe' },
      { sceneNumber: 4, durationSeconds: 4, sceneType: 'cta', shotDescription: 'Finish with a clean branded call to action', onScreenCopy: 'Create your video', transition: 'Soft fade' },
    ],
    voiceoverScript: 'Your website already tells a story. AiWebVideo turns its real pages into a polished campaign ready to share.',
    targetDurationSeconds: 24,
    creativeBrief: 'Premium website-to-video campaign with faithful page details.',
    aspectRatio: '16:9',
    outputQuality: '1080p',
    frameRate: 30,
    variantSeed: 18,
    selectedCaptureIds: ['capture-home', 'capture-features', 'capture-pricing'],
  };
}

function makeJob(id: string, title: string, sourceUrl: string, status = 'done', progress = 100): DemoJob {
  return {
    id,
    title,
    pinned: id === 'job-lucerne',
    status,
    progress,
    statusMessage: status === 'done' ? 'Production complete' : 'Building cinematic scenes',
    etaSeconds: status === 'done' ? 0 : 48,
    mode: 'video',
    sourceUrl,
    vibeBrief: 'Luxury & sleek',
    captureMetadata: {
      logoUrl: '/aiwebvideo/logo.svg',
      brandColors: ['#7c3aed', '#ec4899', '#54e6c1'],
      pageCount: 6,
      screenshotUrl: previewImage,
      title,
      fullPageScreenshotUrl: previewImage,
      mobileScreenshotUrl: previewImage,
      mobileFullPageScreenshotUrl: previewImage,
      recordingUrl: null,
      pages: [
        { url: sourceUrl, title: 'Home', screenshotUrl: previewImage },
        { url: `${sourceUrl}/features`, title: 'Features', screenshotUrl: previewImage },
        { url: `${sourceUrl}/pricing`, title: 'Pricing', screenshotUrl: previewImage },
      ],
    },
    storyboard: storyboard(title),
    workflowState: null,
    errorMessage: null,
    assets: [
      { id: `${id}-asset`, type: 'photo', aspectRatio: '16:9', watermarked: false, url: previewImage, downloadable: true },
    ],
    messages: [
      { id: `${id}-m1`, role: 'user', kind: 'text', content: `Create a polished campaign for ${sourceUrl}`, payload: null, createdAt: now },
      { id: `${id}-m2`, role: 'assistant', kind: 'text', content: 'Your pages were captured and the campaign plan is ready.', payload: null, createdAt: now },
    ],
    updatedAt: now,
    createdAt: now,
  };
}

const initialJobs = [
  makeJob('job-lucerne', 'Lucerne collection launch', 'https://lucerne-boutique.com'),
  makeJob('job-saas', 'AI product studio campaign', 'https://aiwebvideo.com'),
  makeJob('job-property', 'Property platform walkthrough', 'https://example.com/property'),
  makeJob('job-running', 'New feature announcement', 'https://example.com/saas', 'rendering', 72),
];

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch {}
}

const getJobs = () => read<DemoJob[]>('jobs', initialJobs);
const getUsers = () => read<any[]>('users', initialUsers);

function userJobSummary(job: DemoJob) {
  return {
    id: job.id,
    title: job.title,
    sourceUrl: job.sourceUrl,
    status: job.status,
    progress: job.progress,
    mode: job.mode,
    screenshotUrl: previewImage,
    pinned: job.pinned,
    updatedAt: job.updatedAt || now,
    createdAt: job.createdAt || now,
  };
}

const marketing = {
  heading: 'Real pages. Campaign-ready stories.',
  description: 'Website launches, product films and social campaigns created from real brand experiences.',
  videos: {
    showcase: [
      { id: 'showcase-1', url: null, posterUrl: previewImage, caption: 'Fashion store launch', overlayText: 'Real pages shaped into a clear campaign', eyebrow: 'Website campaign' },
      { id: 'showcase-2', url: null, posterUrl: previewImage, caption: 'SaaS product tour', overlayText: 'Features, workflow and results in one story', eyebrow: 'Product launch' },
      { id: 'showcase-3', url: null, posterUrl: previewImage, caption: 'Property walkthrough', overlayText: 'A faster way to present every listing', eyebrow: 'Platform demo' },
    ],
  },
};

function adminJobRows() {
  return getJobs().map((job, index) => ({
    id: job.id,
    title: job.title,
    source_url: job.sourceUrl,
    email: initialUsers[index % initialUsers.length].email,
    status: job.status,
    progress: job.progress,
    generation_provider: index % 2 ? 'Gemini Veo' : 'Open source GPU',
    gpu_seconds: 46 + index * 12,
    generation_cost_usd: 1.42 + index * 0.36,
    credits_spent: 30 + index * 8,
    error_message: null,
  }));
}

function overview() {
  const recentJobs = adminJobRows();
  return {
    providers: { image: 'auto', video: 'auto', fallbackEnabled: true },
    operations: { maintenanceMode: false, registrationsEnabled: true, maxConcurrentJobs: 6 },
    marketing,
    providerStatus: { image: { gemini: true, openSource: true }, video: { gemini: true, openSource: true }, runpodApiKey: true, cloudinary: true },
    users: { total: 1284, active: 1176, paid: 392 },
    jobs: { running: 4, done: 3188, failed: 34 },
    usage: { cost: 486.37, gpu_seconds: 128940 },
    recentJobs,
    costBreakdown: [
      { provider: 'Gemini', model: 'Veo', operation: 'video_generation', quantity: 2840, unit: 'seconds', events: 112, cost: 236.48 },
      { provider: 'RunPod', model: 'WAN', operation: 'video_generation', quantity: 1960, unit: 'seconds', events: 84, cost: 122.91 },
      { provider: 'Gemini', model: 'Imagen', operation: 'image_generation', quantity: 426, unit: 'images', events: 426, cost: 54.84 },
      { provider: 'Google', model: 'TTS', operation: 'voiceover', quantity: 7820, unit: 'seconds', events: 238, cost: 18.62 },
    ],
    videoCostMatrix: [8, 16, 24, 32, 56, 120].map((seconds) => ({ seconds, scenes: Math.ceil(seconds / 8), geminiFast1080Usd: seconds * .18, geminiFast4kUsd: seconds * .32, geminiStandard1080Usd: seconds * .36, geminiStandard4kUsd: seconds * .54, userCredits1080: seconds + 6, userCredits4k: seconds * 3 + 6, narrationCredits: 6, videoAndPhotosExtraCredits: 12 })),
    costCatalog: { text: { inputToken: .0000005, outputToken: .0000015 }, video: { fast1080: .18, standard1080: .36 }, image: { twoK: .12, fourK: .24 }, ttsAudioSecond: .0024 },
  };
}

function response(data: unknown, status = 200) {
  return Promise.resolve(new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } }));
}

async function requestBody(input: RequestInfo | URL, init?: RequestInit) {
  if (typeof init?.body === 'string') {
    try { return JSON.parse(init.body); } catch { return {}; }
  }
  if (input instanceof Request) {
    try { return await input.clone().json(); } catch { return {}; }
  }
  return {};
}

if (!localStorage.getItem('aiwebvideo_token')) localStorage.setItem('aiwebvideo_token', 'aiwebvideo-demo-token');

const nativeFetch = window.fetch.bind(window);

window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const raw = input instanceof Request ? input.url : String(input);
  const url = new URL(raw, window.location.origin);
  if (!url.pathname.startsWith('/api/')) return nativeFetch(input, init);

  const path = url.pathname;
  const method = (init?.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
  const body = await requestBody(input, init);

  if (path === '/api/user/me') return response(demoUser);
  if (path === '/api/user/jobs') return response({ jobs: getJobs().map(userJobSummary) });
  if (path === '/api/marketing') return response(read('marketing', marketing));

  if (path === '/api/admin/overview') return response(overview());
  if (path === '/api/admin/users') {
    const query = (url.searchParams.get('search') || '').toLowerCase();
    const users = getUsers().filter((user) => !query || String(user.email).toLowerCase().includes(query));
    return response({ users, total: users.length, page: Number(url.searchParams.get('page') || 1), pageSize: 25, adminCount: users.filter((user) => user.is_admin).length });
  }
  const userMatch = path.match(/^\/api\/admin\/users\/([^/]+)$/);
  if (userMatch) {
    const users = getUsers().map((user) => user.id === userMatch[1] ? { ...user, plan: body.plan ?? user.plan, credits_balance: body.creditsBalance ?? user.credits_balance, account_status: body.accountStatus ?? user.account_status, is_admin: body.isAdmin ?? user.is_admin } : user);
    write('users', users);
    return response({ user: users.find((user) => user.id === userMatch[1]) });
  }
  if (path === '/api/admin/jobs') {
    const status = url.searchParams.get('status') || 'all';
    const query = (url.searchParams.get('search') || '').toLowerCase();
    return response({ jobs: adminJobRows().filter((job) => (status === 'all' || job.status === status) && (!query || `${job.title} ${job.source_url} ${job.email}`.toLowerCase().includes(query))) });
  }
  if (/^\/api\/admin\/jobs\//.test(path)) return response({ updated: true });
  if (path === '/api/admin/audit') return response({ events: [
    { id: 'audit-1', action: 'provider.settings.updated', admin_email: 'demo@aiwebvideo.com', target_type: 'system', target_id: 'generation', created_at: '2026-08-23T15:22:00.000Z' },
    { id: 'audit-2', action: 'user.plan.changed', admin_email: 'demo@aiwebvideo.com', target_type: 'user', target_id: 'usr-3', created_at: '2026-08-21T10:15:00.000Z' },
    { id: 'audit-3', action: 'landing.updated', admin_email: 'demo@aiwebvideo.com', target_type: 'marketing', target_id: 'homepage', created_at: '2026-08-18T09:05:00.000Z' },
  ] });
  if (path === '/api/admin/settings') return response({ ...overview().providers, ...overview().operations, ...body });
  if (path === '/api/admin/marketing') {
    write('marketing', body);
    return response(body);
  }
  if (path === '/api/admin/marketing/upload') return response({ url: previewImage, kind: 'image' });

  if (path === '/api/capture' || path === '/api/uploads') {
    const id = `job-${Date.now()}`;
    const created = makeJob(id, path === '/api/capture' ? 'Website campaign' : 'Studio production', body.url || 'https://example.com');
    write('jobs', [created, ...getJobs()]);
    return response({ jobId: id, status: 'done' });
  }

  const jobAction = path.match(/^\/api\/jobs\/([^/]+)(?:\/(storyboard|render|quote|cancel|workflow|reuse|claim|messages))?$/);
  if (jobAction) {
    const id = decodeURIComponent(jobAction[1]);
    const action = jobAction[2];
    let jobs = getJobs();
    let job = jobs.find((item) => item.id === id);
    if (!job) {
      job = makeJob(id, 'New AI video campaign', 'https://example.com');
      jobs = [job, ...jobs];
      write('jobs', jobs);
    }
    if (!action && method === 'DELETE') {
      write('jobs', jobs.filter((item) => item.id !== id));
      return response({ deleted: true });
    }
    if (!action && method === 'PATCH') {
      const updated = { ...job, title: body.title ?? job.title, pinned: body.pinned ?? job.pinned, updatedAt: now };
      write('jobs', jobs.map((item) => item.id === id ? updated : item));
      return response({ id, title: updated.title, pinned: updated.pinned, updatedAt: now });
    }
    if (action === 'reuse') {
      const nextId = `${id}-remix-${Date.now()}`;
      const reused: DemoJob = { ...job, id: nextId, title: `${job.title} — remix`, pinned: false, updatedAt: now, createdAt: now };
      write('jobs', [reused, ...jobs]);
      return response({ jobId: nextId, status: reused.status });
    }
    if (action === 'storyboard') return response({ jobId: id, status: 'done' });
    if (action === 'render') return response({ jobId: id, status: 'done', creditsSpent: 30, creditsRemaining: demoUser.creditsBalance - 30 });
    if (action === 'quote') return response({ generatedSeconds: 24, perSecondCredits: 1, videoCredits: 24, photoCredits: 0, narrationCredits: 6, totalCredits: 30, balance: demoUser.creditsBalance, shortfall: 0, affordable: true });
    if (action === 'cancel') return response({ cancelling: true, immediate: true });
    if (action === 'workflow') return response({ saved: true, updatedAt: now });
    if (action === 'claim') return response({ claimed: true });
    if (action === 'messages') return response({ id: `message-${Date.now()}`, createdAt: now });
    return response(job);
  }

  if (/^\/api\/uploads\/[^/]+\/add$/.test(path)) return response({ jobId: path.split('/')[3], added: 2 });
  if (/^\/api\/(stripe|paypal)\/checkout$/.test(path)) return response({ checkoutUrl: '/aiwebvideo/pricing#plans' });
  if (path === '/api/stripe/portal') return response({ portalUrl: '/aiwebvideo/profile' });
  if (/^\/api\/paypal\/subscriptions\//.test(path)) return response({ ok: true });

  if (path.startsWith('/api/auth/')) {
    localStorage.setItem('aiwebvideo_token', 'aiwebvideo-demo-token');
    window.dispatchEvent(new Event('aiwebvideo-auth-changed'));
    if (path.includes('request-code') || path.includes('resend-code')) return response({ sent: true, expiresInSeconds: 600 });
    return response({ token: 'aiwebvideo-demo-token', user: demoUser, claimed: true });
  }

  return response({ ok: true, demo: true });
};
