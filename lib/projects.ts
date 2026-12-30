export const github = "https://github.com/s1liconcow";

export type Project = {
  name: string;
  year: number;
  category: "Agent tools" | "Infrastructure" | "Security" | "Publications";
  summary: string;
  detail: string;
  tech: readonly string[];
} & ({ repo: string; site?: string } | { repo?: never; site: string });

export const memento = {
  name: "Memento",
  year: 2026,
  category: "Agent tools",
  summary:
    "Gives coding agents a shared memory of your code and the decisions behind it.",
  detail:
    "One query can trace a function across repositories and bring back the design note that explains why it works that way.",
  tech: ["Rust", "SQLite", "MCP"],
  repo: "memento",
  site: "https://s1liconcow.github.io/memento/site/",
} as const satisfies Project;

const s3AppendProxy = {
  name: "S3 Append Proxy",
  year: 2026,
  category: "Infrastructure",
  summary:
    "Adds an append operation to S3 so a log can grow without rewriting the whole object.",
  detail:
    "Rust and Python clients use the same append operation to store an ordered key-value index and persist changed SQLite pages.",
  tech: ["Rust", "S3", "SQLite"],
  repo: "s3-append-proxy",
  site: "https://s1liconcow.github.io/s3-append-proxy/",
} as const satisfies Project;

export const justAuth = {
  name: "JustAuth",
  year: 2026,
  category: "Security",
  summary:
    "Checks whether each sensitive action fits the task a person or AI agent is working on.",
  detail:
    "It uses identity, device and resource context to allow the action, ask for more information or deny it. An audit log records the decision and why it was made.",
  tech: ["Authorization", "Audit"],
  site: "https://justauth.tech",
} as const satisfies Project;

export const featuredProjects = [memento, s3AppendProxy, justAuth];

export const projects: Project[] = [
  ...featuredProjects,
  {
    name: "verify-local",
    year: 2026,
    category: "Infrastructure",
    summary:
      "Tests how a system behaves when requests race, processes crash and clients retry.",
    detail:
      "It shrinks a failing sequence into a small, replayable test case. A JSON Lines adapter lets the same Rust controller test services written in different languages.",
    tech: ["Rust", "Fault injection"],
    repo: "verify-local",
  },
  {
    name: "Ensemble",
    year: 2026,
    category: "Agent tools",
    summary:
      "Coordinates coding agents that try different solutions to the same engineering problem.",
    detail:
      "Each round starts with a baseline. A separate verifier repeats the measurements before the team keeps a change.",
    tech: ["Python", "Agent skills"],
    repo: "Ensemble",
  },
  {
    name: "Bitbay",
    year: 2026,
    category: "Agent tools",
    summary:
      "Connects team conversations, issues, coding agents and Git in one workspace.",
    detail:
      "A release links back to the original discussion, the agents’ reviews and the exact commit a person approved.",
    tech: ["JavaScript", "Git", "Object storage"],
    repo: "Bitbay",
    site: "https://bitbay.dchalloner.workers.dev/",
  },
  {
    name: "RepoGauge",
    year: 2026,
    category: "Agent tools",
    summary:
      "Turns bug fixes from a repository’s history into benchmarks for coding agents.",
    detail:
      "It runs agents against the same failing tests and reports which fixes pass, how long each took and what each cost.",
    tech: ["Python", "Docker", "SWE-bench"],
    repo: "repogauge",
    site: "https://repogauge.org",
  },
  {
    name: "ClawFS",
    year: 2026,
    category: "Infrastructure",
    summary:
      "Gives multiple agents a persistent, shared filesystem backed by object storage.",
    detail:
      "File data and a log of metadata changes live in the same object store, so operators can run it without a separate metadata database.",
    tech: ["Rust", "FUSE", "S3", "GCS"],
    repo: "clawfs",
    site: "https://clawfs.dev",
  },
  {
    name: "IntentCheck",
    year: 2026,
    category: "Agent tools",
    summary:
      "Replays a coding agent’s session and flags lines in a pull request that the log can’t explain.",
    detail:
      "It starts at the base commit, applies the recorded edits and compares the result with the submitted patch. Reviewers can see exactly where the two differ.",
    tech: ["Python", "GitHub Actions"],
    repo: "intentcheck",
  },
  {
    name: "Access Control Based on Entire Request Path",
    year: 2024,
    category: "Publications",
    summary:
      "An invention disclosure on enforcing regional data controls along a network path.",
    detail:
      "The proposed access check covers every device a request crosses, including the intermediate hops between the source and destination.",
    tech: ["TDCommons", "Data governance"],
    site: "https://www.tdcommons.org/dpubs_series/6837/",
  },
  {
    name: "Securing apps for Googlers using Anthos Service Mesh",
    year: 2022,
    category: "Publications",
    summary:
      "How we used a service mesh to secure access to Google’s internal applications.",
    detail:
      "Anthony Bushong and I wrote about applying a consistent access policy to services running in the cloud and in Google’s own data centers.",
    tech: ["Google Cloud", "Istio"],
    site: "https://cloud.google.com/blog/topics/developers-practitioners/securing-apps-googlers-using-anthos-service-mesh",
  },
];

export function projectUrl(project: Project) {
  return project.site ?? `${github}/${project.repo}`;
}
