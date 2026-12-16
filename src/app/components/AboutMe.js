'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';

const skillGroups = [
  {
    label: 'Languages',
    skills: ['Python', 'Go', 'Java', 'C++', 'TypeScript', 'JavaScript', 'SQL', 'Bash'],
  },
  {
    label: 'Backend & Distributed Systems',
    skills: [
      'Django',
      'Node.js',
      'REST APIs',
      'gRPC',
      'Microservices',
      'Async Processing',
      'Caching',
      'Concurrency',
    ],
  },
  {
    label: 'Cloud & Infrastructure',
    skills: ['AWS', 'GCP', 'Kubernetes', 'Docker', 'CI/CD', 'GitHub Actions', 'Linux', 'Terraform'],
  },
  {
    label: 'Data & Reliability',
    skills: [
      'PostgreSQL',
      'Redis',
      'RabbitMQ',
      'OpenTelemetry',
      'Prometheus',
      'Grafana',
      'Monitoring',
      'Incident Response',
    ],
  },
];

export function AboutMe() {
  return (
    <div
      id="about-me"
      className="snap-section container mx-auto place-content-center min-h-screen p-8 pb-20 gap-20
      bg-[url('/images/grid.png')]/75 bg-repeat bg-contain bg-fixed"
    >
      <div className="place-content-center pt-36">
        <motion.p
          className="leading-7 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ease: 'linear', duration: 2 }}
        >
          Software Engineer
        </motion.p>
        <motion.h1
          className="text-5xl font-bold mb-9"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ease: 'linear', duration: 1, x: 0 }}
        >
          About Me
        </motion.h1>
        <motion.p
          className="leading-7 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ease: 'linear', duration: 2 }}
        >
          I’m a Software Engineer currently working on AI developer tooling at{' '}
          <b className="font-mono">Meta</b> (via Tundra Technical Solutions) in
          New York, building test plans, automated evaluations, and
          evaluation harnesses for code-generation workflows. I’m also
          pursuing an M.S. in Computer Science and Engineering at the
          University at Buffalo, SUNY (Aug 2024 – Dec 2025).
        </motion.p>
        <motion.p
          className="leading-7 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ease: 'linear', duration: 2 }}
        >
          Previously, I was a Software Engineer at{' '}
          <b className="font-mono">Redprint</b>, where I built and maintained
          low-latency REST APIs and high-throughput Python and Go services
          handling 17k+ daily jobs at 99.95% availability, and instrumented
          production systems with distributed tracing and alerting to cut
          MTTR by 40%.
        </motion.p>
        <motion.p
          className="leading-7 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ease: 'linear', duration: 2 }}
        >
          Before that, I spent over two years at{' '}
          <b className="font-mono">Colgate-Palmolive</b> in Mumbai, first as
          an intern and then as a Software Engineer, building Python/Django
          backend services and REST APIs for global pricing, planning, and
          inventory workflows used across 100+ countries — processing over
          1.1M records daily, containerizing services on GCP and Kubernetes,
          and improving CI/CD pipelines with GitHub Actions.
        </motion.p>
        <motion.p
          className="leading-7 mb-9"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ease: 'linear', duration: 2 }}
        >
          Outside of my day job, I contribute as a reviewer on the{' '}
          <a
            className="underline underline-offset-2"
            href="https://github.com/diesel-rs/diesel"
            target="_blank"
          >
            Diesel
          </a>{' '}
          repository, helping ensure quality Rust code for a robust database
          toolkit — alongside personal systems projects like a fault-tolerant
          distributed key-value store (Go, Raft, gRPC) and KernelScope, a
          Linux observability tool built with eBPF, Prometheus, and Grafana.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ease: 'linear', duration: 2 }}
          className="flex flex-col gap-4"
        >
          {skillGroups.map((group) => (
            <div key={group.label}>
              <p className="text-sm font-semibold mb-2">{group.label}</p>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge
                    key={skill}
                    className="border-[#e2b714] text-[#e2b714]"
                    variant="outline"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
