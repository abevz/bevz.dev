export type SkillGroupData = {
  title: string;
  description: string;
};

export const production: SkillGroupData[] = [
  {
    title: "Kubernetes operations",
    description:
      "On-premises Kubernetes and Linux across dev, test, stage, and production: initial cluster/control-plane build, upgrades, node replacement, Istio ingress certificate maintenance, capacity planning, and incident response.",
  },
  {
    title: "CI/CD",
    description:
      "Jenkins pipelines, GitLab CI integration, Harbor, shared base images, multi-stage Dockerfiles, blue-green deployments, and maintenance-mode release windows.",
  },
  {
    title: "Data platform",
    description:
      "PostgreSQL/Patroni HA, Ceph, Istio, RabbitMQ, and Redis integrated into the Kubernetes platform foundation.",
  },
];

export const lab: SkillGroupData[] = [
  {
    title: "IaC and GitOps",
    description:
      "Proxmox, Kubernetes, OpenTofu/Terraform, Ansible, SOPS/Age, Argo CD, External Secrets Operator, Vault, Kyverno, and cosign.",
  },
  {
    title: "Kubernetes and CI automation",
    description:
      "cert-manager and Istio Gateway configuration; Kubernetes Gateway API CRD and Traefik automation; GitHub Actions workflows for CI, release packaging, and IaC validation.",
  },
  {
    title: "Observability",
    description:
      "Prometheus, Grafana, Loki, and Grafana Alloy in development/test and lab environments; dashboards adapted from public examples.",
  },
];
