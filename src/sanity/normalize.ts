import type { Achievement, AchievementCategory, ContentDate, ContentImage, EntrepreneurshipInitiative, Project, Testimonial, WebUrl } from "../types/content";
import type { IndustryExperience, TechnicalCertification } from "../types/it";

export interface SkillGroup { readonly title: string; readonly items: readonly string[] }
export interface AboutProjectView {
  readonly id: string; readonly title: string; readonly kind: string; readonly year: string;
  readonly ongoing: boolean; readonly summary: string; readonly details: readonly string[]; readonly technologies: readonly string[];
}
export interface PortfolioContent {
  readonly projects: readonly Project[];
  readonly achievements: readonly Achievement[];
  readonly certifications: readonly TechnicalCertification[];
  readonly testimonials: readonly Testimonial[];
  readonly ventures: readonly EntrepreneurshipInitiative[];
  readonly experience: readonly IndustryExperience[];
  readonly skills: { readonly it: readonly SkillGroup[]; readonly about: readonly SkillGroup[] };
  readonly aboutProjects: readonly AboutProjectView[];
}

type Row = Record<string, unknown>;
const record = (value: unknown): Row => value && typeof value === "object" && !Array.isArray(value) ? value as Row : {};
const rows = (value: unknown): Row[] => Array.isArray(value) ? value.map(record) : [];
const str = (value: unknown): string | undefined => typeof value === "string" && value.trim() ? value.trim() : undefined;
const list = (value: unknown): string[] => Array.isArray(value) ? [...new Set(value.map(str).filter((s): s is string => Boolean(s)))] : [];
const integer = (value: unknown, min: number, max: number): value is number => typeof value === "number" && Number.isInteger(value) && value >= min && value <= max;
const slug = (value: unknown) => typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) ? value : undefined;
const isPublic = (row: Row) => Boolean(str(row._id)) && !String(row._id).startsWith("drafts.") && !String(row._id).startsWith("versions.");
const id = (row: Row) => str(row.legacyId) ?? String(row._id);

function https(value: unknown): WebUrl | undefined {
  if (typeof value !== "string") return undefined;
  try { const url = new URL(value); return url.protocol === "https:" && !url.username && !url.password ? url.href as WebUrl : undefined; } catch { return undefined; }
}
export function normalizeDate(value: unknown): ContentDate | undefined {
  const { year, month, day } = record(value);
  if (!integer(year, 1900, 2200) || (month != null && !integer(month, 1, 12)) || (day != null && (!integer(day, 1, 31) || month == null))) return undefined;
  if (typeof month === "number" && typeof day === "number" && new Date(Date.UTC(year, month - 1, day)).getUTCDate() !== day) return undefined;
  return { year, ...(typeof month === "number" ? { month } : {}), ...(typeof day === "number" ? { day } : {}) };
}
function calendarDate(value: unknown): string | undefined {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const [year, month, day] = value.split("-").map(Number);
  return normalizeDate({ year, month, day }) ? value : undefined;
}
function image(value: unknown): ContentImage | undefined {
  const row = record(value), src = https(row.src), alt = str(row.alt);
  // Only Sanity's image CDN is accepted from CMS projections. No arbitrary image hosts.
  if (!src || new URL(src).hostname !== "cdn.sanity.io" || !new URL(src).pathname.startsWith("/images/") || !alt || !integer(row.width, 1, 30000) || !integer(row.height, 1, 30000)) return undefined;
  return { src, alt, width: row.width, height: row.height, ...(str(row.caption) ? { caption: str(row.caption) } : {}) };
}
const imageList = (value: unknown) => rows(value).map(image).filter((item): item is ContentImage => Boolean(item));
function unique<T>(items: readonly T[], key: (item: T) => string): T[] {
  const seen = new Set<string>();
  return items.filter((item) => { const value = key(item); if (seen.has(value)) return false; seen.add(value); return true; });
}
function normalizeProject(row: Row): Project | undefined {
  const title = str(row.title), description = str(row.description), category = str(row.category), projectSlug = slug(row.slug);
  if (!isPublic(row) || !title || !description || !category || !projectSlug || !integer(row.year, 1900, 2200) || (row.type !== "Academic Group Project" && row.type !== "Personal Project")) return undefined;
  return {
    id: id(row), slug: projectSlug, title, description, category, type: row.type, year: row.year,
    technologies: list(row.technologies), featured: row.featured === true,
    status: row.status === "in-progress" || row.status === "completed" || row.status === "archived" ? row.status : undefined,
    thumbnail: image(row.thumbnail), screenshots: imageList(row.screenshots), githubUrl: https(row.githubUrl), liveDemoUrl: https(row.liveDemoUrl),
    problem: str(row.problem), solution: str(row.solution), contribution: str(row.contribution), architecture: list(row.architecture),
    challenges: list(row.challenges), results: list(row.results), resultsContext: str(row.resultsContext), repositoryResults: list(row.repositoryResults),
  };
}
const achievementCategories: readonly string[] = ["Academic", "Cybersecurity", "Artificial Intelligence", "Competitions", "Teaching", "Leadership", "Personal"];
const certificationCategories = ["Cybersecurity", "Networking", "Artificial Intelligence", "Cloud", "Software Development", "Other IT Qualifications"];

/** Runtime checks supplement TypeGen: imports and API writes can bypass Studio validation. */
export function normalizePortfolio(value: unknown): PortfolioContent {
  const data = record(value);
  const projects = unique(rows(data.projects).flatMap((row) => { const project = normalizeProject(row); return project ? [project] : []; }), (p) => p.slug);
  const achievements = rows(data.achievements).flatMap((row): Achievement[] => {
    const title = str(row.title), description = str(row.description), itemSlug = slug(row.slug);
    if (!isPublic(row) || !title || !description || !itemSlug || !achievementCategories.includes(String(row.category))) return [];
    return [{ id: id(row), title, description, slug: itemSlug, category: row.category as AchievementCategory, date: normalizeDate(row.date), image: image(row.image), verificationUrl: https(row.verificationUrl), featured: row.featured === true }];
  });
  const certifications = rows(data.certifications).flatMap((row): TechnicalCertification[] => {
    const title = str(row.title), issuer = str(row.issuer), completionDate = calendarDate(row.completionDate);
    if (!isPublic(row) || !title || !issuer || !completionDate || !certificationCategories.includes(String(row.category)) || completionDate > new Date().toISOString().slice(0, 10)) return [];
    return [{ id: id(row), title, issuer, category: String(row.category), completionDate: completionDate as TechnicalCertification["completionDate"], credentialId: str(row.credentialId), verificationUrl: https(row.verificationUrl), image: image(row.image), description: str(row.description) }];
  });
  const testimonials = rows(data.testimonials).flatMap((row): Testimonial[] => {
    const name = str(row.name), testimonial = str(row.testimonial);
    if (!isPublic(row) || !name || !testimonial || row.published !== true || row.publicationConsent !== "granted" || (row.context !== "it" && row.context !== "tutor" && row.context !== "entrepreneurship")) return [];
    return [{ id: id(row), name, testimonial, role: str(row.role), context: row.context, published: true, publicationConsent: "granted", date: normalizeDate(row.date), displayOrder: integer(row.displayOrder, 0, Number.MAX_SAFE_INTEGER) ? row.displayOrder : undefined, image: row.imagePublicationConsent === "granted" ? image(row.image) : undefined, imagePublicationConsent: row.imagePublicationConsent === "granted" ? "granted" : undefined }];
  });
  const ventures = rows(data.ventures).flatMap((row): EntrepreneurshipInitiative[] => {
    const name = str(row.name), description = str(row.description), itemSlug = slug(row.slug);
    if (!isPublic(row) || !name || !description || !itemSlug) return [];
    return [{ id: id(row), name, description, slug: itemSlug, myRole: str(row.myRole), category: str(row.category), startYear: integer(row.startYear, 1900, 2200) ? row.startYear : undefined, status: row.status === "idea" || row.status === "exploring" || row.status === "in-progress" || row.status === "launched" ? row.status : undefined, websiteUrl: https(row.websiteUrl), images: imageList(row.images), technologies: list(row.technologies), featured: row.featured === true }];
  });
  const experience = rows(data.experience).flatMap((row): IndustryExperience[] => {
    const role = str(row.role), organization = str(row.organization), startDate = calendarDate(row.startDate), endDate = calendarDate(row.endDate), responsibilities = list(row.responsibilities);
    if (!isPublic(row) || row.visible !== true || !role || !organization || !startDate || !responsibilities.length || (endDate && endDate < startDate)) return [];
    const format = (d: string) => new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`));
    return [{ id: id(row), role, organization, period: `${format(startDate)}${row.current === true ? " – Present" : endDate ? ` – ${format(endDate)}` : ""}`, description: responsibilities.join(" "), responsibilities }];
  });
  function skillsFor(surface: "it" | "about"): SkillGroup[] {
    const groups = new Map<string, string[]>();
    for (const row of rows(data.skills)) {
      const name = str(row.name), category = str(row.category);
      if (!isPublic(row) || row.visible !== true || row.surface !== surface || !name || !category) continue;
      const items = groups.get(category) ?? [];
      if (!items.includes(name)) items.push(name);
      groups.set(category, items);
    }
    return [...groups].map(([title, items]) => ({ title, items }));
  }
  const projectRows = rows(data.projects);
  const aboutProjects = projects.map((project): AboutProjectView => {
    const source = record(projectRows.find((row) => id(row) === project.id)?.aboutSummary);
    return { id: project.id, title: str(source.title) ?? project.title, kind: project.type === "Personal Project" ? "Personal project" : "Academic group project", year: String(project.year), ongoing: project.status === "in-progress", summary: str(source.description) ?? project.description, details: list(source.details).length ? list(source.details) : [project.problem, project.solution, project.contribution, ...(project.results ?? [])].filter((s): s is string => Boolean(s)), technologies: Array.isArray(source.technologies) ? list(source.technologies) : project.technologies };
  });
  return { projects, achievements: unique(achievements, (a) => a.slug), certifications: unique(certifications, (c) => c.id), testimonials: unique(testimonials, (t) => t.id), ventures: unique(ventures, (v) => v.slug), experience: unique(experience, (e) => e.id), skills: { it: skillsFor("it"), about: skillsFor("about") }, aboutProjects };
}
