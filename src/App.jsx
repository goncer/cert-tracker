import { useState, useEffect, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const CERTS = [
  {
    id: "terraform",
    name: "Terraform Associate",
    version: "004",
    emoji: "🏗️",
    color: "#7B68EE",
    accent: "#9F8FFF",
    cost: "$70",
    format: "MCQ · 57 questions · 60 min",
    passing: "70%",
    order: 1,
    weeks: [
      {
        week: 1, title: "IaC Foundations + Core Workflow", domain: "Foundations",
        goal: "Understand WHY Terraform exists and nail the basic CLI cycle",
        days: [
          { day: "Mon", task: "Read: What is IaC? Declarative vs Imperative. Terraform vs Ansible vs CloudFormation", type: "theory", url: "https://developer.hashicorp.com/terraform/intro" },
          { day: "Tue", task: "Official docs: Install Terraform + run Get Started with Docker provider (no cloud needed)", type: "hands-on", url: "https://developer.hashicorp.com/terraform/tutorials/docker-get-started" },
          { day: "Wed", task: "Practice: init → plan → apply → destroy cycle. Do it 3 times until it's muscle memory", type: "hands-on", url: "https://developer.hashicorp.com/terraform/tutorials/docker-get-started/docker-build" },
          { day: "Thu", task: "Learn: providers, resources, variables, outputs. Write a .tf file from scratch", type: "hands-on", url: "https://developer.hashicorp.com/terraform/language/resources" },
          { day: "Fri", task: "Review: terraform fmt, validate, console commands. Read HCL syntax docs", type: "theory", url: "https://developer.hashicorp.com/terraform/cli/commands" },
          { day: "Sat", task: "Build: provision a local Nginx container with Terraform. Customize variables", type: "project", url: "https://developer.hashicorp.com/terraform/tutorials/docker-get-started/docker-variables" },
        ],
        checkpoint: "You can write a basic .tf file, run the full workflow, and explain IaC to someone",
      },
      {
        week: 2, title: "State Management", domain: "State",
        goal: "Master terraform.tfstate — this is where most exam questions live",
        days: [
          { day: "Mon", task: "Read: what is state, why it exists, what's inside .tfstate (open one and look)", type: "theory", url: "https://developer.hashicorp.com/terraform/language/state" },
          { day: "Tue", task: "Practice: terraform state list, show, mv, rm. Break things intentionally", type: "hands-on", url: "https://developer.hashicorp.com/terraform/cli/state/inspect" },
          { day: "Wed", task: "Learn: local vs remote backends. Set up S3 backend (or Terraform Cloud free tier)", type: "hands-on", url: "https://developer.hashicorp.com/terraform/language/settings/backends/s3" },
          { day: "Thu", task: "Read: state locking, sensitive data in state, terraform refresh", type: "theory", url: "https://developer.hashicorp.com/terraform/language/state/locking" },
          { day: "Fri", task: "Practice: terraform import an existing resource. Understand what changes", type: "hands-on", url: "https://developer.hashicorp.com/terraform/cli/import" },
          { day: "Sat", task: "Mini-project: two workspaces (dev/prod) with shared remote state", type: "project", url: "https://developer.hashicorp.com/terraform/cli/workspaces" },
        ],
        checkpoint: "You can explain what happens to state on plan/apply/destroy and troubleshoot drift",
      },
      {
        week: 3, title: "Modules + Variables + Functions", domain: "Modules",
        goal: "Write reusable, production-grade Terraform code",
        days: [
          { day: "Mon", task: "Read: module structure, root vs child modules, when to use them", type: "theory", url: "https://developer.hashicorp.com/terraform/language/modules" },
          { day: "Tue", task: "Practice: use a public module from registry (e.g. terraform-aws-modules/vpc)", type: "hands-on", url: "https://registry.terraform.io/namespaces/terraform-aws-modules" },
          { day: "Wed", task: "Build: create your own reusable module with input variables and outputs", type: "project", url: "https://developer.hashicorp.com/terraform/tutorials/modules/module-create" },
          { day: "Thu", task: "Learn: variable types, validation, sensitive variables, locals", type: "theory", url: "https://developer.hashicorp.com/terraform/language/values/variables" },
          { day: "Fri", task: "Practice: built-in functions — lookup, merge, flatten, toset, count vs for_each", type: "hands-on", url: "https://developer.hashicorp.com/terraform/language/functions" },
          { day: "Sat", task: "Refactor week 1-2 code using modules and for_each instead of repetition", type: "project", url: "https://developer.hashicorp.com/terraform/language/meta-arguments/for_each" },
        ],
        checkpoint: "You can build and consume a module, use for_each, and chain outputs between modules",
      },
      {
        week: 4, title: "HCP Terraform + Security", domain: "Cloud & Security",
        goal: "Cover cloud/enterprise topics and security best practices",
        days: [
          { day: "Mon", task: "Sign up for HCP Terraform free tier. Create a workspace connected to GitHub", type: "hands-on", url: "https://app.terraform.io/public/signup/account" },
          { day: "Tue", task: "Learn: VCS-driven workflow, CLI-driven workflow, API-driven workflow differences", type: "theory", url: "https://developer.hashicorp.com/terraform/cloud-docs/run/cli" },
          { day: "Wed", task: "Practice: run a plan via HCP Terraform UI. Understand sentinel policies concept", type: "hands-on", url: "https://developer.hashicorp.com/terraform/tutorials/cloud/cloud-sign-up" },
          { day: "Thu", task: "Read: secrets in Terraform — env vars, vault provider, never hardcode in .tf", type: "theory", url: "https://developer.hashicorp.com/terraform/tutorials/configuration-language/sensitive-variables" },
          { day: "Fri", task: "Learn: terraform workspaces vs directories, when to use each", type: "theory", url: "https://developer.hashicorp.com/terraform/cli/workspaces" },
          { day: "Sat", task: "Full review: re-read all exam objectives from developer.hashicorp.com checklist", type: "review", url: "https://www.hashicorp.com/certification/terraform-associate" },
        ],
        checkpoint: "You can explain HCP Terraform workflows and know where NOT to store secrets",
      },
      {
        week: 5, title: "Mock Exams + Weak Spots", domain: "Exam Prep",
        goal: "Close gaps, build confidence, book the exam",
        days: [
          { day: "Mon", task: "Full mock exam (60 questions) — note every wrong answer", type: "exam-prep", url: "https://www.examtopics.com/exams/hashicorp/terraform-associate-003/" },
          { day: "Tue", task: "Review all wrong answers. Build a cheat sheet of weak topics", type: "review", url: "https://developer.hashicorp.com/terraform/tutorials/certification-003/associate-review-003" },
          { day: "Wed", task: "Targeted practice on weakest 2-3 topics only", type: "hands-on", url: "https://developer.hashicorp.com/terraform/tutorials/certification-003" },
          { day: "Thu", task: "Full mock exam #2 (Bryan Krausen's Udemy practice tests)", type: "exam-prep", url: "https://www.udemy.com/course/terraform-associate-practice-exam/" },
          { day: "Fri", task: "Register and schedule the exam (~$70 via hashicorp.com/certification)", type: "admin", url: "https://www.hashicorp.com/certification/terraform-associate" },
          { day: "Sat", task: "Final mock exam #3. Scoring 80%+ consistently = you're ready. Rest.", type: "exam-prep", url: "https://www.examtopics.com/exams/hashicorp/terraform-associate-003/" },
        ],
        checkpoint: "Scoring 80%+ on 3 consecutive mocks = book it. You're ready.",
      },
    ],
  },
  {
    id: "saa",
    name: "AWS SAA-C03",
    version: "C03",
    emoji: "☁️",
    color: "#FF9900",
    accent: "#FFB84D",
    cost: "$150",
    format: "MCQ · 65 questions · 130 min",
    passing: "720/1000",
    order: 2,
    weeks: [
      {
        week: 1, title: "AWS Foundations + IAM + Core Services", domain: "All domains",
        goal: "Get the mental model right before diving into services",
        days: [
          { day: "Mon", task: "Read: AWS global infrastructure — regions, AZs, edge locations. Why it matters for resilience", type: "theory", url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html" },
          { day: "Tue", task: "Read: IAM deep dive — users, groups, roles, policies (inline vs managed). Least privilege", type: "theory", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html" },
          { day: "Wed", task: "Practice: AWS free tier account. Create IAM user, attach policy, test permissions. Never use root", type: "hands-on", url: "https://aws.amazon.com/free/" },
          { day: "Thu", task: "Read: EC2 basics — instance types, AMIs, security groups. On-Demand vs Reserved vs Spot pricing", type: "theory", url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html" },
          { day: "Fri", task: "Read: S3 fundamentals — buckets, objects, storage classes, versioning, lifecycle policies", type: "theory", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html" },
          { day: "Sat", task: "Do 20 practice questions on IAM + EC2 from Tutorials Dojo. Review all wrong answers", type: "exam-prep", url: "https://tutorialsdojo.com/aws-cheat-sheets/" },
        ],
        checkpoint: "You can explain IAM least privilege, EC2 pricing models, and S3 storage classes",
      },
      {
        week: 2, title: "Networking — VPC (Most Tested)", domain: "Secure 30% + Resilient 26%",
        goal: "VPC is the backbone of everything. Master it early",
        days: [
          { day: "Mon", task: "Read: VPC fundamentals — CIDR blocks, public vs private subnets, Internet Gateway, Route Tables", type: "theory", url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html" },
          { day: "Tue", task: "Draw: a 3-tier VPC from memory (public ALB → private EC2 → private RDS). NAT Gateway", type: "theory", url: "https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Scenario2.html" },
          { day: "Wed", task: "Read: Security Groups (stateful) vs NACLs (stateless) — know the difference cold", type: "theory", url: "https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Security.html" },
          { day: "Thu", task: "Read: VPC Peering, VPC Endpoints (Gateway vs Interface), PrivateLink", type: "theory", url: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-endpoints.html" },
          { day: "Fri", task: "Read: VPN Gateway vs Direct Connect vs Transit Gateway — hybrid connectivity", type: "theory", url: "https://docs.aws.amazon.com/vpc/latest/userguide/vpn-connections.html" },
          { day: "Sat", task: "Do 25 practice questions on VPC/networking. Draw the architecture for each wrong answer", type: "exam-prep", url: "https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/" },
        ],
        checkpoint: "Given a networking scenario you can pick the right component and explain stateful vs stateless",
      },
      {
        week: 3, title: "Compute — EC2 + Lambda + Containers", domain: "High-Performing 24%",
        goal: "Know when to use EC2 vs Lambda vs ECS vs Fargate",
        days: [
          { day: "Mon", task: "Read: EC2 advanced — placement groups, Auto Scaling policies, lifecycle hooks", type: "theory", url: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html" },
          { day: "Tue", task: "Read: Load Balancers — ALB (HTTP, path routing) vs NLB (TCP, low latency) vs CLB (legacy)", type: "theory", url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html" },
          { day: "Wed", task: "Read: Lambda — triggers, concurrency limits, layers, Lambda@Edge. Serverless use cases", type: "theory", url: "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html" },
          { day: "Thu", task: "Read: ECS (Fargate vs EC2 launch type), EKS basics for SAA, App Runner", type: "theory", url: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html" },
          { day: "Fri", task: "Read: Elastic Beanstalk — managed PaaS, deployment options, when to recommend it", type: "theory", url: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html" },
          { day: "Sat", task: "Do 25 questions on Compute. Focus on 'Lambda vs EC2 vs Fargate' scenario types", type: "exam-prep", url: "https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/" },
        ],
        checkpoint: "Given a workload description you can choose the right compute and justify it",
      },
      {
        week: 4, title: "Storage + Databases", domain: "High-Performing 24% + Cost 20%",
        goal: "Pick the right storage and DB for every scenario",
        days: [
          { day: "Mon", task: "Read: EBS volume types (gp3, io2, st1, sc1) — IOPS vs throughput. Snapshots, encryption", type: "theory", url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-volume-types.html" },
          { day: "Tue", task: "Read: EFS (shared NFS Linux) vs FSx for Windows vs FSx for Lustre (HPC). Decision tree", type: "theory", url: "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html" },
          { day: "Wed", task: "Read: RDS — Multi-AZ (HA failover) vs Read Replicas (read scaling). Aurora vs RDS. RDS Proxy", type: "theory", url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html" },
          { day: "Thu", task: "Read: DynamoDB — partition keys, GSI/LSI, DAX caching, on-demand vs provisioned, Streams", type: "theory", url: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html" },
          { day: "Fri", task: "Read: ElastiCache (Redis vs Memcached), Redshift (warehouse), Athena (query S3), Neptune", type: "theory", url: "https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/WhatIs.html" },
          { day: "Sat", task: "Do 25 questions on Storage + DBs. Drill RDS Multi-AZ vs Read Replica — most common mistake", type: "exam-prep", url: "https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/" },
        ],
        checkpoint: "You can choose RDS/Aurora/DynamoDB/Redshift for any scenario and explain Multi-AZ vs Read Replica",
      },
      {
        week: 5, title: "Security — Biggest Domain (30%)", domain: "Secure 30%",
        goal: "Spend extra time here — 30% of exam and very scenario-heavy",
        days: [
          { day: "Mon", task: "Read: KMS — CMKs, key rotation, envelope encryption, SSE-S3 vs SSE-KMS vs SSE-C", type: "theory", url: "https://docs.aws.amazon.com/kms/latest/developerguide/overview.html" },
          { day: "Tue", task: "Read: IAM advanced — permission boundaries, SCPs (Organizations), cross-account access", type: "theory", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html" },
          { day: "Wed", task: "Read: Shield (DDoS — Standard free vs Advanced), WAF (web ACLs), GuardDuty (threat detection)", type: "theory", url: "https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html" },
          { day: "Thu", task: "Read: Cognito (user pools vs identity pools), Secrets Manager vs Parameter Store, Macie", type: "theory", url: "https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html" },
          { day: "Fri", task: "Read: CloudTrail (API logging), Config (compliance), Security Hub, Inspector (vuln scanning)", type: "theory", url: "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html" },
          { day: "Sat", task: "Do 30 security questions. Most important mock session — review every wrong answer in depth", type: "exam-prep", url: "https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/" },
        ],
        checkpoint: "You can pick the right security service for: encryption, DDoS, auth, logging, compliance",
      },
      {
        week: 6, title: "Resilience + High Availability", domain: "Resilient 26%",
        goal: "Design for failure — multi-AZ, multi-region, failover patterns",
        days: [
          { day: "Mon", task: "Read: Route 53 routing policies — Simple, Weighted, Latency, Failover, Geolocation. Health checks", type: "theory", url: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html" },
          { day: "Tue", task: "Read: CloudFront — distributions, origins, cache behaviors, OAC for S3. When to use", type: "theory", url: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html" },
          { day: "Wed", task: "Read: Global Accelerator vs CloudFront — static IPs vs HTTP cache. Exam loves this comparison", type: "theory", url: "https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html" },
          { day: "Thu", task: "Read: SQS (decoupling, DLQ), SNS (pub/sub, fan-out), EventBridge, Step Functions", type: "theory", url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html" },
          { day: "Fri", task: "Read: DR patterns — Backup & Restore, Pilot Light, Warm Standby, Multi-Site. RTO/RPO tradeoffs", type: "theory", url: "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html" },
          { day: "Sat", task: "Do 25 resilience questions. Focus on multi-region DR and SQS/SNS fan-out patterns", type: "exam-prep", url: "https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/" },
        ],
        checkpoint: "Given RTO/RPO requirements you can recommend the right DR strategy and cost tradeoff",
      },
      {
        week: 7, title: "Cost Optimization + Monitoring", domain: "Cost 20% + extras",
        goal: "Cost questions are often the tiebreaker between two correct-looking answers",
        days: [
          { day: "Mon", task: "Read: EC2 savings — Reserved Instances (Standard vs Convertible), Savings Plans, Spot best practices", type: "theory", url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-reserved-instances.html" },
          { day: "Tue", task: "Read: S3 cost optimization — Intelligent-Tiering, lifecycle policies, Glacier Deep Archive", type: "theory", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html" },
          { day: "Wed", task: "Read: CloudWatch — metrics, alarms, Logs, Log Insights, Container Insights. X-Ray for tracing", type: "theory", url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html" },
          { day: "Thu", task: "Read: Cost Explorer, AWS Budgets, Trusted Advisor, Compute Optimizer", type: "theory", url: "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html" },
          { day: "Fri", task: "Read: Kinesis (Streams vs Firehose vs Analytics), Glue, Lake Formation, QuickSight", type: "theory", url: "https://docs.aws.amazon.com/streams/latest/dev/introduction.html" },
          { day: "Sat", task: "Do 25 cost + monitoring questions. Trick: cheapest = Spot + Reserved combo or S3 lifecycle", type: "exam-prep", url: "https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/" },
        ],
        checkpoint: "You can spot the cheapest valid architecture and know which monitoring tool fits which use case",
      },
      {
        week: 8, title: "Full Mocks + Book It", domain: "All domains",
        goal: "80%+ consistently across all 4 domains = you are ready",
        days: [
          { day: "Mon", task: "Full mock #1 — 65 questions, 130 min strict. Tutorials Dojo timed mode. Simulate real exam", type: "exam-prep", url: "https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/" },
          { day: "Tue", task: "Review every wrong answer from mock #1. Find the AWS doc page for each. Don't skip", type: "review", url: "https://docs.aws.amazon.com/" },
          { day: "Wed", task: "Targeted drill on your 2 weakest domains from mock #1 — 20 questions each", type: "exam-prep", url: "https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/" },
          { day: "Thu", task: "Full mock #2 — different question set. Track score per domain. Need 80%+ overall", type: "exam-prep", url: "https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/" },
          { day: "Fri", task: "Review mock #2 wrong answers. Update personal cheat sheet of tricky services", type: "review", url: "https://tutorialsdojo.com/aws-cheat-sheets/" },
          { day: "Sat", task: "Book the exam (online proctored, $150). Final 30-question rapid-fire. Sleep well.", type: "admin", url: "https://aws.amazon.com/certification/certified-solutions-architect-associate/" },
        ],
        checkpoint: "Scoring 80%+ on 2 Tutorials Dojo full mocks = book the exam. Passing is 720/1000 (~72%)",
      },
    ],
  },
  {
    id: "cka",
    name: "CKA",
    version: "v1.34",
    emoji: "⎈",
    color: "#326CE5",
    accent: "#5B8DEF",
    cost: "$445",
    format: "Hands-on terminal · 15-20 tasks · 120 min",
    passing: "66%",
    order: 3,
    weeks: [
      {
        week: 1, title: "Cluster Architecture & kubectl Basics", domain: "Architecture 25%",
        goal: "Understand every component and get comfortable in a K8s terminal",
        days: [
          { day: "Mon", task: "Read: K8s architecture — control plane (apiserver, etcd, scheduler, controller-manager) vs worker nodes", type: "theory", url: "https://kubernetes.io/docs/concepts/overview/components/" },
          { day: "Tue", task: "Install: minikube or kind locally. Verify with kubectl cluster-info and kubectl get nodes", type: "hands-on", url: "https://minikube.sigs.k8s.io/docs/start/" },
          { day: "Wed", task: "Practice: kubectl get/describe/delete on pods, nodes, namespaces. Use -o wide and -o yaml", type: "hands-on", url: "https://kubernetes.io/docs/reference/kubectl/" },
          { day: "Thu", task: "Drill: kubectl run, create, expose, edit. Learn --dry-run=client -o yaml — critical exam skill", type: "hands-on", url: "https://kubernetes.io/docs/reference/kubectl/cheatsheet/" },
          { day: "Fri", task: "Read: RBAC basics — roles, clusterroles, rolebindings. Understand service accounts", type: "theory", url: "https://kubernetes.io/docs/reference/access-authn-authz/rbac/" },
          { day: "Sat", task: "Set up exam aliases: alias k=kubectl, enable autocomplete. Practice using them exclusively", type: "hands-on", url: "https://kubernetes.io/docs/reference/kubectl/cheatsheet/#kubectl-autocomplete" },
        ],
        checkpoint: "You can navigate a cluster, describe every control plane component, and generate YAML with --dry-run",
      },
      {
        week: 2, title: "kubeadm + Cluster Setup", domain: "Architecture 25%",
        goal: "Bootstrap a real cluster from scratch — shows up directly in exam",
        days: [
          { day: "Mon", task: "Read: kubeadm init flow, what it does step by step, certificates it generates", type: "theory", url: "https://kubernetes.io/docs/reference/setup-tools/kubeadm/" },
          { day: "Tue", task: "Lab: spin up 2 VMs (or KodeKloud playground) and bootstrap with kubeadm init + join", type: "hands-on", url: "https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/create-cluster-kubeadm/" },
          { day: "Wed", task: "Install a CNI plugin (Flannel or Calico). Verify nodes reach Ready state", type: "hands-on", url: "https://docs.tigera.io/calico/latest/getting-started/kubernetes/quickstart" },
          { day: "Thu", task: "Practice: kubeadm upgrade plan, understand the upgrade flow (control plane first, then workers)", type: "hands-on", url: "https://kubernetes.io/docs/tasks/administer-cluster/kubeadm/kubeadm-upgrade/" },
          { day: "Fri", task: "Read: etcd backup with etcdctl snapshot save. Practice restore procedure", type: "hands-on", url: "https://kubernetes.io/docs/tasks/administer-cluster/configure-upgrade-etcd/#backing-up-an-etcd-cluster" },
          { day: "Sat", task: "Drill: full cluster bootstrap from memory — init, CNI, join worker, verify. Time yourself", type: "project", url: "https://killercoda.com/killer-shell-cka" },
        ],
        checkpoint: "You can bootstrap a 2-node cluster, install CNI, and backup/restore etcd without looking it up",
      },
      {
        week: 3, title: "Workloads — Pods, Deployments, Jobs", domain: "Workloads 15%",
        goal: "Deploy and manage every workload type confidently",
        days: [
          { day: "Mon", task: "Read: Pod lifecycle, restart policies, init containers, sidecar containers", type: "theory", url: "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/" },
          { day: "Tue", task: "Practice: create pods with resource requests/limits, liveness/readiness probes via --dry-run YAML", type: "hands-on", url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/" },
          { day: "Wed", task: "Practice: Deployments — create, scale, rollout, rollback. Know kubectl rollout undo", type: "hands-on", url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" },
          { day: "Thu", task: "Practice: DaemonSets, StatefulSets — when to use each, how they differ from Deployments", type: "hands-on", url: "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/" },
          { day: "Fri", task: "Practice: Jobs and CronJobs — completions, parallelism, schedule syntax", type: "hands-on", url: "https://kubernetes.io/docs/concepts/workloads/controllers/job/" },
          { day: "Sat", task: "Drill: create a Deployment with 3 replicas, rolling update, rollback to v1. Time yourself", type: "project", url: "https://killercoda.com/killer-shell-cka" },
        ],
        checkpoint: "You can deploy, update, rollback any workload type and explain StatefulSet vs Deployment",
      },
      {
        week: 4, title: "Scheduling + Node Management", domain: "Workloads 15%",
        goal: "Control where workloads land — common exam task type",
        days: [
          { day: "Mon", task: "Read: nodeSelector, nodeAffinity, podAffinity, podAntiAffinity — differences and use cases", type: "theory", url: "https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/" },
          { day: "Tue", task: "Practice: taint a node, add tolerations to a pod. Verify scheduling behavior", type: "hands-on", url: "https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/" },
          { day: "Wed", task: "Practice: manually schedule a pod (nodeName field). Static pod in /etc/kubernetes/manifests", type: "hands-on", url: "https://kubernetes.io/docs/tasks/configure-pod-container/static-pod/" },
          { day: "Thu", task: "Read: resource quotas, LimitRanges on namespaces. Create one and test it", type: "hands-on", url: "https://kubernetes.io/docs/concepts/policy/resource-quotas/" },
          { day: "Fri", task: "Practice: cordon, drain, uncordon a node. Understand what happens to pods", type: "hands-on", url: "https://kubernetes.io/docs/tasks/administer-cluster/safely-drain-node/" },
          { day: "Sat", task: "Drill: 3 scheduling scenarios from killercoda — taint+toleration, affinity, static pod", type: "project", url: "https://killercoda.com/killer-shell-cka" },
        ],
        checkpoint: "You can control pod placement with taints/tolerations/affinity and manage node maintenance",
      },
      {
        week: 5, title: "Services & Networking — Part 1", domain: "Networking 20%",
        goal: "Expose workloads correctly — ClusterIP vs NodePort vs LoadBalancer vs Ingress",
        days: [
          { day: "Mon", task: "Read: K8s networking model — every pod gets an IP, pod-to-pod communication, kube-proxy", type: "theory", url: "https://kubernetes.io/docs/concepts/cluster-administration/networking/" },
          { day: "Tue", task: "Practice: create ClusterIP, NodePort, LoadBalancer services. Test with kubectl exec", type: "hands-on", url: "https://kubernetes.io/docs/concepts/services-networking/service/" },
          { day: "Wed", task: "Practice: kubectl expose, service selectors, Endpoints object. Debug a broken service", type: "hands-on", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/expose/expose-intro/" },
          { day: "Thu", task: "Read: DNS in K8s — CoreDNS, FQDN format (svc.namespace.svc.cluster.local)", type: "theory", url: "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/" },
          { day: "Fri", task: "Practice: nslookup from inside a pod, verify DNS resolution for services and pods", type: "hands-on", url: "https://kubernetes.io/docs/tasks/administer-cluster/dns-debugging-resolution/" },
          { day: "Sat", task: "Drill: expose a deployment, verify from another pod, break selector and debug", type: "project", url: "https://killercoda.com/killer-shell-cka" },
        ],
        checkpoint: "You can expose any workload, debug service connectivity, and explain DNS resolution",
      },
      {
        week: 6, title: "Networking — NetworkPolicies & Ingress", domain: "Networking 20%",
        goal: "Control traffic flow — NetworkPolicies are heavily tested",
        days: [
          { day: "Mon", task: "Read: NetworkPolicy spec — podSelector, namespaceSelector, ingress/egress rules, deny-all", type: "theory", url: "https://kubernetes.io/docs/concepts/services-networking/network-policies/" },
          { day: "Tue", task: "Practice: create a default deny-all policy. Then allow specific pod-to-pod traffic", type: "hands-on", url: "https://kubernetes.io/docs/concepts/services-networking/network-policies/#default-deny-all-ingress-traffic" },
          { day: "Wed", task: "Practice: namespace-scoped policies — allow traffic only from same namespace", type: "hands-on", url: "https://kubernetes.io/docs/concepts/services-networking/network-policies/" },
          { day: "Thu", task: "Read: Ingress resources — rules, paths, TLS termination, Ingress controller concept", type: "theory", url: "https://kubernetes.io/docs/concepts/services-networking/ingress/" },
          { day: "Fri", task: "Practice: create an Ingress resource with path-based routing. Use nginx ingress controller", type: "hands-on", url: "https://kubernetes.github.io/ingress-nginx/deploy/" },
          { day: "Sat", task: "Drill: 3 NetworkPolicy tasks from killercoda — write policies from scratch", type: "project", url: "https://killercoda.com/killer-shell-cka" },
        ],
        checkpoint: "You can write NetworkPolicies from scratch and debug ingress routing",
      },
      {
        week: 7, title: "Storage — PV, PVC, StorageClasses", domain: "Storage 10%",
        goal: "Smallest domain, but exam always includes at least one storage task",
        days: [
          { day: "Mon", task: "Read: volume types — emptyDir, hostPath, configMap, secret, PVC. When to use each", type: "theory", url: "https://kubernetes.io/docs/concepts/storage/volumes/" },
          { day: "Tue", task: "Practice: create a PersistentVolume (hostPath), a PVC, and mount it in a pod", type: "hands-on", url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-persistent-volume-storage/" },
          { day: "Wed", task: "Read: access modes (RWO, ROX, RWX), reclaim policies (Retain, Delete), StorageClass", type: "theory", url: "https://kubernetes.io/docs/concepts/storage/persistent-volumes/" },
          { day: "Thu", task: "Practice: dynamic provisioning with a StorageClass. Verify PVC binds automatically", type: "hands-on", url: "https://kubernetes.io/docs/concepts/storage/dynamic-provisioning/" },
          { day: "Fri", task: "Practice: resize a PVC (if StorageClass allows). volumeClaimTemplates in StatefulSets", type: "hands-on", url: "https://kubernetes.io/docs/concepts/storage/persistent-volumes/#expanding-persistent-volumes-claims" },
          { day: "Sat", task: "Drill: PV+PVC+pod from scratch, verify data persists after pod restart", type: "project", url: "https://killercoda.com/killer-shell-cka" },
        ],
        checkpoint: "You can create PV/PVC/StorageClass and mount volumes — explain access mode restrictions",
      },
      {
        week: 8, title: "Troubleshooting — Pods & Applications", domain: "Troubleshooting 30%",
        goal: "Biggest domain. Systematic debugging is the real CKA skill",
        days: [
          { day: "Mon", task: "Learn the debugging ladder: get → describe → logs → events → exec. Use for every broken pod", type: "theory", url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/" },
          { day: "Tue", task: "Practice: debug CrashLoopBackOff — wrong command, missing config, failing liveness probe", type: "hands-on", url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/#my-pod-is-crashing-or-otherwise-unhealthy" },
          { day: "Wed", task: "Practice: debug ImagePullBackOff, Pending (no resources, taint), OOMKilled", type: "hands-on", url: "https://kubernetes.io/docs/concepts/containers/images/#imagepullbackoff" },
          { day: "Thu", task: "Practice: kubectl logs --previous, exec -it for interactive debug, port-forward for network check", type: "hands-on", url: "https://kubernetes.io/docs/reference/kubectl/cheatsheet/" },
          { day: "Fri", task: "Practice: debug a broken service (wrong selector, wrong port, missing endpoint)", type: "hands-on", url: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/" },
          { day: "Sat", task: "Drill: 4 broken pods from killercoda — diagnose and fix each in under 5 minutes", type: "project", url: "https://killercoda.com/killer-shell-cka" },
        ],
        checkpoint: "You have a systematic debugging procedure and can fix common failures fast under time pressure",
      },
      {
        week: 9, title: "Troubleshooting — Cluster & Control Plane", domain: "Troubleshooting 30%",
        goal: "Node failures and control plane issues — the hardest exam scenarios",
        days: [
          { day: "Mon", task: "Learn: where control plane logs live — journalctl -u kubelet, /var/log/pods, crictl ps", type: "theory", url: "https://kubernetes.io/docs/tasks/debug/debug-cluster/" },
          { day: "Tue", task: "Practice: break kubelet config on a worker node, diagnose and fix it", type: "hands-on", url: "https://kubernetes.io/docs/tasks/administer-cluster/kubeadm/kubeadm-reconfigure/" },
          { day: "Wed", task: "Practice: a node shows NotReady — check kubelet service, certs, network plugin", type: "hands-on", url: "https://kubernetes.io/docs/tasks/debug/debug-cluster/#looking-at-logs" },
          { day: "Thu", task: "Practice: break a static pod manifest, diagnose via kubectl and /etc/kubernetes/manifests", type: "hands-on", url: "https://kubernetes.io/docs/tasks/configure-pod-container/static-pod/" },
          { day: "Fri", task: "Read: certificate troubleshooting — kubeadm certs check-expiration, manual cert rotation", type: "theory", url: "https://kubernetes.io/docs/setup/best-practices/certificates/" },
          { day: "Sat", task: "Drill: full cluster failure scenario — broken control plane, diagnose from scratch", type: "project", url: "https://killercoda.com/killer-shell-cka" },
        ],
        checkpoint: "You can diagnose a NotReady node and broken control plane using logs and journalctl",
      },
      {
        week: 10, title: "Security — RBAC, Contexts, Secrets", domain: "Architecture 25%",
        goal: "Security tasks are common and deceptively tricky under time pressure",
        days: [
          { day: "Mon", task: "Read: RBAC full model — User vs ServiceAccount, Role vs ClusterRole, binding scope", type: "theory", url: "https://kubernetes.io/docs/reference/access-authn-authz/rbac/" },
          { day: "Tue", task: "Practice: create a Role that allows only get/list on pods in one namespace. Test with auth can-i", type: "hands-on", url: "https://kubernetes.io/docs/reference/access-authn-authz/rbac/#role-and-clusterrole" },
          { day: "Wed", task: "Practice: create a ServiceAccount, bind a ClusterRole, use it in a pod spec", type: "hands-on", url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/" },
          { day: "Thu", task: "Practice: kubeconfig contexts — add a new cluster, switch contexts, set default namespace", type: "hands-on", url: "https://kubernetes.io/docs/tasks/access-application-cluster/configure-access-multiple-clusters/" },
          { day: "Fri", task: "Practice: create Secrets (generic, TLS, dockerconfigjson), mount as env vars and volumes", type: "hands-on", url: "https://kubernetes.io/docs/concepts/configuration/secret/" },
          { day: "Sat", task: "Drill: RBAC scenario — create user with limited permissions, verify with --as flag", type: "project", url: "https://killercoda.com/killer-shell-cka" },
        ],
        checkpoint: "You can create RBAC from scratch, test permissions, and manage kubeconfig contexts fluently",
      },
      {
        week: 11, title: "Speed Drills + Weak Spots", domain: "All domains",
        goal: "CKA is won or lost on speed — 15-20 tasks in 120 minutes",
        days: [
          { day: "Mon", task: "Time yourself: create Deployment + Service + NetworkPolicy from scratch. Target under 6 min", type: "hands-on", url: "https://killercoda.com/killer-shell-cka" },
          { day: "Tue", task: "Time yourself: etcd backup + restore procedure. Target under 5 min", type: "hands-on", url: "https://kubernetes.io/docs/tasks/administer-cluster/configure-upgrade-etcd/#backing-up-an-etcd-cluster" },
          { day: "Wed", task: "Time yourself: bootstrap a cluster join (kubeadm). Know the token regeneration command", type: "hands-on", url: "https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/create-cluster-kubeadm/" },
          { day: "Thu", task: "Bookmark now: PV/PVC YAML, NetworkPolicy YAML, kubeadm join syntax in kubernetes.io/docs", type: "admin", url: "https://kubernetes.io/docs/" },
          { day: "Fri", task: "Identify your 2 weakest domains. Redo killercoda labs for those topics only", type: "review", url: "https://killercoda.com/killer-shell-cka" },
          { day: "Sat", task: "Full timed mock: 15 tasks, 2 hours. Use only kubernetes.io docs. Score yourself honestly", type: "exam-prep", url: "https://killercoda.com/killer-shell-cka" },
        ],
        checkpoint: "Completing 15 tasks in under 2 hours with docs allowed. If not, add 1-2 more weeks here.",
      },
      {
        week: 12, title: "Killer.sh + Book the Exam", domain: "Final prep",
        goal: "Killer.sh is harder than the real exam — pass it and you're ready",
        days: [
          { day: "Mon", task: "Register and schedule the exam at training.linuxfoundation.org ($445, includes 1 free retake)", type: "admin", url: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/" },
          { day: "Tue", task: "Activate Killer.sh attempt #1 (included with exam, 36h access). Full session", type: "exam-prep", url: "https://killer.sh" },
          { day: "Wed", task: "Review ALL Killer.sh answers — including ones you got right. Read every explanation", type: "review", url: "https://killer.sh" },
          { day: "Thu", task: "Redo every Killer.sh task you got wrong or were slow on", type: "hands-on", url: "https://killer.sh" },
          { day: "Fri", task: "Activate Killer.sh attempt #2. Treat it like the real exam — 2h strict, no interruptions", type: "exam-prep", url: "https://killer.sh" },
          { day: "Sat", task: "Light review only — aliases, bookmarks, exam UI check. Sleep early. Don't cram.", type: "rest", url: "https://kubernetes.io/docs/reference/kubectl/cheatsheet/" },
        ],
        checkpoint: "Scoring 60%+ on Killer.sh (harder than real exam) = you are ready to sit",
      },
    ],
  },
];

const TYPE_META = {
  theory:     { label: "Theory",   color: "#94A3B8" },
  "hands-on": { label: "Lab",      color: "#34D399" },
  project:    { label: "Project",  color: "#A78BFA" },
  "exam-prep":{ label: "Mock",     color: "#FB923C" },
  review:     { label: "Review",   color: "#FBBF24" },
  admin:      { label: "Admin",    color: "#EC4899" },
  rest:       { label: "Rest",     color: "#475569" },
};

// ─── STORAGE ────────────────────────────────────────────────────────────────

const LS = {
  get: (k, fb = null) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del: (k) => { try { localStorage.removeItem(k); } catch {} },
};

// ─── GIST API ────────────────────────────────────────────────────────────────

const GIST_FILE = "devops-cert-tracker.json";

const gist = {
  headers: (token) => ({
    "Authorization": `Bearer ${token}`,
    "Accept": "application/vnd.github+json",
    "Content-Type": "application/json",
  }),
  async verifyToken(token) {
    const res = await fetch("https://api.github.com/user", { headers: gist.headers(token) });
    if (!res.ok) throw new Error("Invalid token — check it and try again");
    return (await res.json()).login;
  },
  async findExisting(token) {
    const res = await fetch("https://api.github.com/gists?per_page=100", { headers: gist.headers(token) });
    if (!res.ok) return null;
    const list = await res.json();
    const found = list.find(g => g.files?.[GIST_FILE]);
    return found ? found.id : null;
  },
  async load(token, gistId) {
    const res = await fetch(`https://api.github.com/gists/${gistId}`, { headers: gist.headers(token) });
    if (!res.ok) throw new Error(`Could not load Gist (${res.status})`);
    const raw = (await res.json()).files?.[GIST_FILE]?.content;
    if (!raw) throw new Error("Progress file not found in Gist");
    return JSON.parse(raw);
  },
  async create(token, progress) {
    const res = await fetch("https://api.github.com/gists", {
      method: "POST", headers: gist.headers(token),
      body: JSON.stringify({ description: "DevOps cert tracker", public: false,
        files: { [GIST_FILE]: { content: JSON.stringify(progress) } } }),
    });
    if (!res.ok) throw new Error(`Could not create Gist (${res.status})`);
    return (await res.json()).id;
  },
  async save(token, gistId, progress) {
    const res = await fetch(`https://api.github.com/gists/${gistId}`, {
      method: "PATCH", headers: gist.headers(token),
      body: JSON.stringify({ files: { [GIST_FILE]: { content: JSON.stringify(progress) } } }),
    });
    if (!res.ok) throw new Error(`Could not save Gist (${res.status})`);
  },
};

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

function ProgressRing({ pct, color, size = 48 }) {
  const r = size / 2 - 4;
  const circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3.5" />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={circ * (1 - pct / 100)}
        transform={`rotate(-90 ${size/2} ${size/2})`}
        style={{ transition: "stroke-dashoffset 0.4s ease" }} />
      <text x={size/2} y={size/2 + 4} textAnchor="middle" fill={color} fontSize="11" fontWeight="700" fontFamily="Courier New">
        {pct}%
      </text>
    </svg>
  );
}

function Dashboard({ certs, progress, onSelect }) {
  const certStats = certs.map(c => {
    const total = c.weeks.reduce((s, w) => s + w.days.length, 0);
    const done = c.weeks.reduce((s, w, wi) =>
      s + w.days.filter((_, di) => progress[`${c.id}-${wi}-${di}`]).length, 0);
    return { ...c, total, done, pct: Math.round((done / total) * 100) };
  });

  const totalDays = certStats.reduce((s, c) => s + c.total, 0);
  const totalDone = certStats.reduce((s, c) => s + c.done, 0);
  const totalPct = Math.round((totalDone / totalDays) * 100);

  return (
    <div>
      <div style={{ textAlign: "center", padding: "32px 0 24px" }}>
        <div style={{ fontSize: "10px", letterSpacing: "5px", color: "#475569", marginBottom: "10px", fontWeight: "700" }}>
          DEVOPS CERTIFICATION ROADMAP
        </div>
        <h1 style={{
          fontFamily: "'Georgia', serif", fontWeight: "400",
          fontSize: "clamp(24px, 6vw, 38px)", margin: "0 0 6px",
          background: "linear-gradient(135deg, #7B68EE, #FF9900, #326CE5)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>Your Path to DevOps</h1>
        <p style={{ color: "#475569", fontSize: "12px", margin: "0 0 28px" }}>
          {totalDone} of {totalDays} days complete · ~18 months · ~30 min/day
        </p>
        <div style={{ maxWidth: "360px", margin: "0 auto 8px" }}>
          <div style={{ height: "6px", background: "rgba(255,255,255,0.04)", borderRadius: "3px", overflow: "hidden" }}>
            <div style={{
              height: "100%", width: `${totalPct}%`,
              background: "linear-gradient(90deg, #7B68EE, #FF9900, #326CE5)",
              borderRadius: "3px", transition: "width 0.5s ease",
            }} />
          </div>
          <div style={{ textAlign: "right", marginTop: "4px", fontSize: "10px", color: "#475569" }}>{totalPct}% overall</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" }}>
        {certStats.map((c, i) => {
          const isUnlocked = i === 0 || certStats[i - 1].pct === 100;
          return (
            <div key={c.id} onClick={() => isUnlocked && onSelect(c.id)} style={{
              padding: "18px 20px",
              background: isUnlocked ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.01)",
              border: `1px solid ${c.pct > 0 ? c.color + "44" : "rgba(255,255,255,0.07)"}`,
              borderRadius: "14px", cursor: isUnlocked ? "pointer" : "default",
              opacity: isUnlocked ? 1 : 0.45, transition: "all 0.15s ease",
              display: "flex", alignItems: "center", gap: "16px",
            }}>
              <div style={{
                width: "36px", height: "36px", borderRadius: "50%",
                background: c.pct > 0 ? `${c.color}22` : "rgba(255,255,255,0.04)",
                border: `2px solid ${c.pct > 0 ? c.color : "rgba(255,255,255,0.1)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "16px", flexShrink: 0,
              }}>
                {c.pct === 100 ? "✓" : c.emoji}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "14px", fontWeight: "700", color: "#F1F5F9" }}>{c.name}</span>
                  <span style={{ fontSize: "9px", color: c.color, border: `1px solid ${c.color}44`, padding: "1px 6px", borderRadius: "3px", fontWeight: "700" }}>STEP {c.order}</span>
                  {!isUnlocked && <span style={{ fontSize: "9px", color: "#475569", border: "1px solid #47556944", padding: "1px 6px", borderRadius: "3px" }}>🔒 LOCKED</span>}
                </div>
                <div style={{ fontSize: "11px", color: "#64748B", marginBottom: "8px" }}>{c.format} · {c.cost}</div>
                <div style={{ display: "flex", gap: "3px", flexWrap: "wrap" }}>
                  {c.weeks.map((w, wi) => {
                    const wDone = w.days.filter((_, di) => progress[`${c.id}-${wi}-${di}`]).length;
                    const wPct = wDone / w.days.length;
                    return (
                      <div key={wi} title={`Week ${wi + 1}: ${w.title}`} style={{
                        width: "18px", height: "5px", borderRadius: "2px",
                        background: wPct === 1 ? c.color : wPct > 0 ? `${c.color}66` : "rgba(255,255,255,0.08)",
                        transition: "background 0.3s",
                      }} />
                    );
                  })}
                </div>
              </div>
              <ProgressRing pct={c.pct} color={c.color} size={52} />
            </div>
          );
        })}
      </div>

      <div style={{ padding: "16px 18px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px" }}>
        <div style={{ fontSize: "9px", color: "#475569", letterSpacing: "3px", fontWeight: "700", marginBottom: "12px" }}>ROADMAP TIMELINE</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {[
            { name: "Terraform Associate", time: "5 weeks · 1h/day", cost: "$70", color: "#7B68EE" },
            { name: "AWS SAA-C03", time: "8 weeks · 30min/day", cost: "$150", color: "#FF9900" },
            { name: "CKA", time: "12 weeks · 30min/day", cost: "$445", color: "#326CE5" },
            { name: "AWS DevOps Pro", time: "TBD · after CKA", cost: "$300", color: "#10B981" },
          ].map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: item.color, flexShrink: 0 }} />
              <div style={{ fontSize: "12px", color: i < 3 ? "#CBD5E1" : "#475569", flex: 1 }}>{item.name}</div>
              <div style={{ fontSize: "10px", color: "#475569" }}>{item.time}</div>
              <div style={{ fontSize: "10px", color: item.color, fontWeight: "700", minWidth: "36px", textAlign: "right" }}>{item.cost}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CertView({ cert, progress, onToggle, onBack }) {
  const [activeWeek, setActiveWeek] = useState(0);

  const weekPct = (wi) => {
    const total = cert.weeks[wi].days.length;
    const done = cert.weeks[wi].days.filter((_, di) => progress[`${cert.id}-${wi}-${di}`]).length;
    return Math.round((done / total) * 100);
  };

  const totalPct = () => {
    const total = cert.weeks.reduce((s, w) => s + w.days.length, 0);
    const done = cert.weeks.reduce((s, w, wi) => s + w.days.filter((_, di) => progress[`${cert.id}-${wi}-${di}`]).length, 0);
    return Math.round((done / total) * 100);
  };

  const w = cert.weeks[activeWeek];

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", paddingTop: "8px" }}>
        <button onClick={onBack} style={{
          background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
          color: "#94A3B8", padding: "6px 12px", borderRadius: "7px",
          cursor: "pointer", fontFamily: "'Courier New', monospace", fontSize: "11px",
        }}>← Back</button>
        <div>
          <div style={{ fontSize: "10px", color: cert.color, letterSpacing: "3px", fontWeight: "700" }}>{cert.emoji} {cert.name}</div>
          <div style={{ fontSize: "11px", color: "#475569" }}>{cert.format} · {cert.cost} · Pass: {cert.passing}</div>
        </div>
        <div style={{ marginLeft: "auto" }}><ProgressRing pct={totalPct()} color={cert.color} size={48} /></div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: `repeat(${Math.min(cert.weeks.length, 6)}, 1fr)`,
        gap: "5px", marginBottom: "16px",
      }}>
        {cert.weeks.map((wk, i) => {
          const pct = weekPct(i);
          const isActive = activeWeek === i;
          return (
            <button key={i} onClick={() => setActiveWeek(i)} style={{
              padding: "8px 4px", fontSize: "10px", fontWeight: "700",
              fontFamily: "'Courier New', monospace",
              background: isActive ? cert.color : "rgba(255,255,255,0.03)",
              border: `1px solid ${isActive ? cert.color : "rgba(255,255,255,0.07)"}`,
              borderRadius: "7px", color: isActive ? "#0A0E1A" : "#64748B",
              cursor: "pointer", position: "relative", transition: "all 0.15s",
            }}>
              W{i + 1}
              {pct === 100 && (
                <span style={{ position: "absolute", top: "-5px", right: "-4px", background: "#10B981", borderRadius: "50%", width: "13px", height: "13px", fontSize: "7px", display: "flex", alignItems: "center", justifyContent: "center", color: "#0A0E1A", fontWeight: "900" }}>✓</span>
              )}
              {pct > 0 && pct < 100 && (
                <div style={{ position: "absolute", bottom: "2px", left: "50%", transform: "translateX(-50%)", width: "65%", height: "2px", background: "rgba(255,255,255,0.08)", borderRadius: "1px" }}>
                  <div style={{ width: `${pct}%`, height: "100%", background: cert.color, borderRadius: "1px" }} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${cert.color}25`, borderRadius: "12px", padding: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "14px", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap", marginBottom: "4px" }}>
              <span style={{ color: cert.color, fontSize: "10px", letterSpacing: "2px", fontWeight: "700" }}>WEEK {w.week}</span>
              <span style={{ fontSize: "9px", padding: "2px 6px", borderRadius: "3px", background: `${cert.color}15`, color: cert.color, border: `1px solid ${cert.color}30`, fontWeight: "700" }}>{w.domain}</span>
            </div>
            <div style={{ fontSize: "14px", fontWeight: "700", color: "#F1F5F9", marginBottom: "3px" }}>{w.title}</div>
            <div style={{ fontSize: "11px", color: "#64748B" }}>{w.goal}</div>
          </div>
          <ProgressRing pct={weekPct(activeWeek)} color={cert.color} size={46} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {w.days.map((d, di) => {
            const key = `${cert.id}-${activeWeek}-${di}`;
            const done = !!progress[key];
            const tm = TYPE_META[d.type] || TYPE_META.theory;
            return (
              <div key={di} style={{
                display: "grid", gridTemplateColumns: "18px 28px 1fr 24px 52px",
                alignItems: "center", gap: "8px", padding: "9px 10px",
                background: done ? "rgba(16,185,129,0.05)" : `${tm.color}0D`,
                border: `1px solid ${done ? "#10B98125" : tm.color + "25"}`,
                borderRadius: "7px", opacity: done ? 0.5 : 1, transition: "all 0.15s",
              }}>
                <div onClick={() => onToggle(key)} style={{
                  width: "14px", height: "14px", borderRadius: "3px",
                  border: `2px solid ${done ? "#10B981" : tm.color}`,
                  background: done ? "#10B981" : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, transition: "all 0.15s", cursor: "pointer",
                }}>
                  {done && <span style={{ color: "#0A0E1A", fontSize: "9px", fontWeight: "900" }}>✓</span>}
                </div>
                <div style={{ fontSize: "9px", color: "#475569", fontWeight: "700", letterSpacing: "1px" }}>{d.day}</div>
                <div onClick={() => onToggle(key)} style={{ fontSize: "11px", color: done ? "#475569" : "#CBD5E1", lineHeight: "1.4", textDecoration: done ? "line-through" : "none", cursor: "pointer" }}>{d.task}</div>
                {d.url ? (
                  <a href={d.url} target="_blank" rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    title="Open resource"
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      width: "22px", height: "22px", borderRadius: "4px",
                      background: `${tm.color}18`, border: `1px solid ${tm.color}35`,
                      color: tm.color, textDecoration: "none", fontSize: "11px",
                      flexShrink: 0, transition: "all 0.15s",
                    }}>↗</a>
                ) : <div />}
                <div style={{ fontSize: "8px", color: tm.color, border: `1px solid ${tm.color}35`, borderRadius: "3px", padding: "2px 4px", textAlign: "center", fontWeight: "700", whiteSpace: "nowrap" }}>{tm.label}</div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: "12px", padding: "10px 12px", background: `${cert.color}0A`, border: `1px dashed ${cert.color}35`, borderRadius: "7px", fontSize: "11px", color: "#94A3B8", lineHeight: "1.5" }}>
          <span style={{ color: cert.color, fontWeight: "700" }}>✓ Checkpoint: </span>{w.checkpoint}
        </div>
      </div>
    </div>
  );
}

// ─── SETUP MODAL ─────────────────────────────────────────────────────────────

function SetupModal({ onDone }) {
  const [token, setToken] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");

  const handleConnect = async () => {
    if (!token.trim()) return;
    setStatus("loading"); setError("");
    try {
      const login = await gist.verifyToken(token.trim());
      setUsername(login);
      LS.set("gist_token", token.trim());
      setStatus("success");
      setTimeout(() => onDone(token.trim()), 800);
    } catch (e) {
      setStatus("error"); setError(e.message);
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: "16px" }}>
      <div style={{ background: "#0D1117", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "28px 24px", maxWidth: "420px", width: "100%" }}>
        <div style={{ fontSize: "10px", color: "#7B68EE", letterSpacing: "3px", fontWeight: "700", marginBottom: "10px" }}>GITHUB GIST SYNC</div>
        <h2 style={{ fontFamily: "'Georgia', serif", fontWeight: "400", fontSize: "22px", color: "#F1F5F9", margin: "0 0 8px" }}>Connect your account</h2>
        <p style={{ fontSize: "12px", color: "#64748B", margin: "0 0 24px", lineHeight: "1.6" }}>
          Progress saved to a <strong style={{ color: "#94A3B8" }}>secret Gist</strong> — synced across all devices.
        </p>
        <div style={{ marginBottom: "20px" }}>
          <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "2px", marginBottom: "10px", fontWeight: "700" }}>STEP 1 — CREATE A TOKEN</div>
          <div style={{ fontSize: "12px", color: "#94A3B8", lineHeight: "1.7", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "8px", padding: "12px 14px" }}>
            1. Go to <code style={{ color: "#7B68EE", fontSize: "11px" }}>github.com → Settings</code><br/>
            2. <code style={{ color: "#7B68EE", fontSize: "11px" }}>Developer settings → Personal access tokens → Tokens (classic)</code><br/>
            3. <code style={{ color: "#7B68EE", fontSize: "11px" }}>Generate new token (classic)</code><br/>
            4. Check only the <code style={{ color: "#34D399", fontSize: "11px" }}>gist</code> scope<br/>
            5. Copy the token and paste below
          </div>
        </div>
        <div style={{ marginBottom: "20px" }}>
          <div style={{ fontSize: "10px", color: "#475569", letterSpacing: "2px", marginBottom: "8px", fontWeight: "700" }}>STEP 2 — PASTE IT HERE</div>
          <input type="password" placeholder="ghp_xxxxxxxxxxxxxxxxxxxx" value={token}
            onChange={e => { setToken(e.target.value); setStatus("idle"); setError(""); }}
            onKeyDown={e => e.key === "Enter" && handleConnect()}
            style={{ width: "100%", boxSizing: "border-box", background: "rgba(255,255,255,0.04)", border: `1px solid ${status === "error" ? "#F87171" : status === "success" ? "#34D399" : "rgba(255,255,255,0.1)"}`, borderRadius: "8px", padding: "10px 12px", color: "#F1F5F9", fontFamily: "'Courier New', monospace", fontSize: "12px", outline: "none" }}
          />
          {error && <div style={{ fontSize: "11px", color: "#F87171", marginTop: "6px" }}>⚠ {error}</div>}
          {status === "success" && <div style={{ fontSize: "11px", color: "#34D399", marginTop: "6px" }}>✓ Connected as @{username}</div>}
        </div>
        <button onClick={handleConnect} disabled={!token.trim() || status === "loading" || status === "success"} style={{ width: "100%", padding: "12px", background: status === "success" ? "#34D399" : status === "loading" ? "rgba(123,104,238,0.5)" : "#7B68EE", border: "none", borderRadius: "8px", color: status === "success" ? "#0D1117" : "#fff", fontSize: "13px", fontWeight: "700", fontFamily: "'Courier New', monospace", cursor: "pointer", transition: "all 0.2s" }}>
          {status === "loading" ? "Verifying..." : status === "success" ? "✓ Connected!" : "Connect GitHub"}
        </button>
        <p style={{ fontSize: "10px", color: "#334155", textAlign: "center", margin: "12px 0 0", lineHeight: "1.5" }}>Token stored only in your browser's localStorage. Never sent anywhere except api.github.com.</p>
      </div>
    </div>
  );
}

// ─── SYNC BAR ────────────────────────────────────────────────────────────────

function SyncBar({ status, onSetup, onDisconnect }) {
  const states = {
    idle:    { color: "#475569", icon: "●", text: "Gist sync ready" },
    saving:  { color: "#FBBF24", icon: "↑", text: "Saving..." },
    saved:   { color: "#34D399", icon: "✓", text: "Saved to Gist" },
    loading: { color: "#FBBF24", icon: "↓", text: "Loading..." },
    error:   { color: "#F87171", icon: "!", text: "Sync failed" },
    offline: { color: "#475569", icon: "○", text: "Local only" },
  };
  const s = states[status] || states.offline;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "8px", marginBottom: "16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
        <span style={{ color: s.color, fontSize: "12px", transition: "color 0.3s" }}>{s.icon}</span>
        <span style={{ fontSize: "11px", color: "#64748B" }}>{s.text}</span>
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        {status === "offline" ? (
          <button onClick={onSetup} style={{ fontSize: "10px", color: "#7B68EE", background: "rgba(123,104,238,0.1)", border: "1px solid rgba(123,104,238,0.3)", borderRadius: "5px", padding: "3px 9px", cursor: "pointer", fontFamily: "'Courier New', monospace", fontWeight: "700" }}>Connect Gist</button>
        ) : (
          <button onClick={onDisconnect} style={{ fontSize: "10px", color: "#475569", background: "transparent", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "5px", padding: "3px 9px", cursor: "pointer", fontFamily: "'Courier New', monospace" }}>Disconnect</button>
        )}
      </div>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [progress, setProgress] = useState({});
  const [view, setView] = useState("dashboard");
  const [syncStatus, setSyncStatus] = useState("offline");
  const [showSetup, setShowSetup] = useState(false);
  const [gistId, setGistId] = useState(() => LS.get("gist_id"));
  const [token, setToken] = useState(() => LS.get("gist_token"));

  useEffect(() => {
    const init = async () => {
      if (token) {
        setSyncStatus("loading");
        try {
          let id = gistId;
          if (!id) {
            id = await gist.findExisting(token);
            if (id) { LS.set("gist_id", id); setGistId(id); }
          }
          if (id) {
            const remote = await gist.load(token, id);
            setProgress(remote);
          } else {
            setProgress(LS.get("progress_local", {}));
          }
          setSyncStatus("idle");
        } catch {
          setProgress(LS.get("progress_local", {}));
          setSyncStatus("error");
          setTimeout(() => setSyncStatus("idle"), 3000);
        }
      } else {
        setProgress(LS.get("progress_local", {}));
        setSyncStatus("offline");
      }
    };
    init();
  }, []);

  const saveToGist = useCallback(async (newProgress, currentToken, currentGistId) => {
    if (!currentToken) return;
    setSyncStatus("saving");
    try {
      let id = currentGistId;
      if (!id) {
        id = await gist.create(currentToken, newProgress);
        LS.set("gist_id", id); setGistId(id);
      } else {
        await gist.save(currentToken, id, newProgress);
      }
      setSyncStatus("saved");
      setTimeout(() => setSyncStatus("idle"), 2000);
    } catch {
      setSyncStatus("error");
      setTimeout(() => setSyncStatus("idle"), 3000);
    }
  }, []);

  const toggle = useCallback((key) => {
    setProgress(prev => {
      const next = { ...prev, [key]: !prev[key] };
      LS.set("progress_local", next);
      saveToGist(next, token, gistId);
      return next;
    });
  }, [token, gistId, saveToGist]);

  const handleSetupDone = async (newToken) => {
    setToken(newToken);
    setShowSetup(false);
    setSyncStatus("saving");
    try {
      let id = await gist.findExisting(newToken);
      if (id) {
        LS.set("gist_id", id); setGistId(id);
        const remote = await gist.load(newToken, id);
        setProgress(remote);
      } else {
        const current = LS.get("progress_local", {});
        id = await gist.create(newToken, current);
        LS.set("gist_id", id); setGistId(id);
      }
      setSyncStatus("saved");
      setTimeout(() => setSyncStatus("idle"), 2000);
    } catch {
      setSyncStatus("error");
      setTimeout(() => setSyncStatus("idle"), 3000);
    }
  };

  const handleDisconnect = () => {
    LS.del("gist_token"); LS.del("gist_id");
    setToken(null); setGistId(null); setSyncStatus("offline");
  };

  const activeCert = view !== "dashboard" ? CERTS.find(c => c.id === view) : null;

  return (
    <div style={{ minHeight: "100vh", background: "#080C14", color: "#E2E8F0", fontFamily: "'Courier New', monospace" }}>
      {showSetup && <SetupModal onDone={handleSetupDone} />}
      <div style={{ maxWidth: "560px", margin: "0 auto", padding: "16px 16px 48px" }}>
        <SyncBar status={syncStatus} onSetup={() => setShowSetup(true)} onDisconnect={handleDisconnect} />
        {view === "dashboard" ? (
          <Dashboard certs={CERTS} progress={progress} onSelect={setView} />
        ) : activeCert ? (
          <CertView cert={activeCert} progress={progress} onToggle={toggle} onBack={() => setView("dashboard")} />
        ) : null}
      </div>
      <div style={{ textAlign: "center", paddingBottom: "24px", fontSize: "9px", color: "#1E293B", letterSpacing: "2px" }}>
        CLICK DAYS TO TRACK · ↗ TO OPEN RESOURCE · SYNCED TO GITHUB GIST
      </div>
    </div>
  );
}
