export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  /** Stable anchor id; defaults to a slug of the title. */
  anchor?: string;
  label: string;
  description: string;
  focus: string[];
  links: ProjectLink[];
};

export const demoLink = {
  label: "Watch the demo",
  href: "https://github.com/abevz/dibs#readme",
};

export const storyLink = {
  label: "Read the story",
  href: "/notes/why-my-ai-agents-need-an-execution-ledger/",
};

export const projects: Project[] = [
  {
    title: "Platform-IaC",
    label: "Lab / Infrastructure",
    description:
      "I use OpenTofu and Ansible to provision a Kubernetes lab on Proxmox and SOPS to manage secrets.",
    focus: [
      "OpenTofu",
      "Ansible",
      "Kubernetes",
      "SOPS/Age",
      "Cloudflare",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/abevz/platform-iac" },
    ],
  },
  {
    title: "Platform-IaC-GitOps",
    label: "Lab / GitOps",
    description:
      "Argo CD deploys the lab apps, External Secrets pulls secrets from Vault, and Kyverno enforces policy.",
    focus: [
      "Argo CD",
      "External Secrets",
      "Vault",
      "Kyverno",
      "Istio",
      "cosign",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/abevz/platform-iac-gitops" },
    ],
  },
  {
    title: "democicd",
    label: "Demo / Software supply chain",
    description:
      "This demo covers image scanning and signing in GitLab CI, deployment by digest and admission checks in Kubernetes.",
    focus: ["Go", "Kaniko", "Trivy", "cosign", "Argo CD", "Kyverno"],
    links: [
      { label: "GitHub", href: "https://github.com/abevz/democicd" },
    ],
  },
  {
    title: "dibs",
    anchor: "af-coordinator",
    label: "Tool / Task coordination",
    description:
      "A local task queue for coding agents. Two scripts compete for one task. Only one wins. Later, an explicit handoff lets the other worker finish a failed task.",
    focus: ["Go", "SQLite", "Unix socket", "HTTP/JSON", "AI agents"],
    links: [demoLink, storyLink],
  },
];
