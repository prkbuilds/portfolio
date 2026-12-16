'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function Experience() {
  const ref = useRef(null);

  return (
    <div
      id="experience"
      className="snap-section container mx-auto min-h-screen place-content-center p-8 pb-20 gap-20 sm:p-20
      bg-repeat bg-contain bg-fixed"
      ref={ref}
    >
      <motion.h1
        className="text-5xl font-bold mb-9 pt-36"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ease: 'linear', duration: 1, x: 0 }}
      >
        Experience
      </motion.h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="bg-black/30 border-0 backdrop-blur-2xl drop-shadow-2xl">
          <CardHeader>
            <div className="flex items-start justify-between gap-3">
              <CardTitle className="text-2xl font-semibold mb-2">
                Software Engineer at Meta (via Tundra Technical Solutions)
              </CardTitle>
              <Badge
                variant="outline"
                className="border-[#e2b714] text-[#e2b714] whitespace-nowrap"
              >
                −34% resolution time
              </Badge>
            </div>
            <p className="text-sm">March 2026 – Present | New York, US</p>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-6">
              <li>
                Worked across the software development life cycle for AI
                developer tools, turning engineering requirements into test
                plans, automated evaluations, and clear feedback before
                releases.
              </li>
              <li>
                Built high-throughput Python and TypeScript pipelines that
                processed 500k+ technical artifacts weekly, improving
                reviewer agreement by 23%.
              </li>
              <li>
                Built evaluation harnesses and MCP tools for code-generation
                workflows, using telemetry and failure analysis to expand
                defect detection coverage by 17% and reduce resolution time
                by 34%.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-black/30 border-0 backdrop-blur-2xl drop-shadow-2xl">
          <CardHeader>
            <div className="flex items-start justify-between gap-3">
              <CardTitle className="text-2xl font-semibold mb-2">
                Software Engineer at Redprint
              </CardTitle>
              <Badge
                variant="outline"
                className="border-[#e2b714] text-[#e2b714] whitespace-nowrap"
              >
                −40% MTTR
              </Badge>
            </div>
            <p className="text-sm">June 2025 – March 2026 | New York, US</p>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-6">
              <li>
                Built and maintained low-latency REST APIs and high-throughput
                Python and Go services processing 17k daily jobs with 99.95%
                availability.
              </li>
              <li>
                Optimized PostgreSQL queries with indexing and improved Redis
                caching and asynchronous background jobs, reducing p95
                service latency by 38%, manual work by 42%, and data-quality
                incidents by 24%.
              </li>
              <li>
                Owned the software development life cycle from implementation
                and testing through deployment checks and CI/CD across
                releases, reducing post-release regressions by 40%.
              </li>
              <li>
                Instrumented production services with distributed tracing,
                metrics, dashboards, and alerts, reducing MTTR by 40% while
                maintaining a 0.2% production error rate.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-black/30 border-0 backdrop-blur-2xl drop-shadow-2xl">
          <CardHeader>
            <div className="flex items-start justify-between gap-3">
              <CardTitle className="text-2xl font-semibold mb-2">
                Software Engineer at Colgate-Palmolive
              </CardTitle>
              <Badge
                variant="outline"
                className="border-[#e2b714] text-[#e2b714] whitespace-nowrap"
              >
                −78% backlog
              </Badge>
            </div>
            <p className="text-sm">August 2022 – August 2024 | Mumbai, India</p>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-6">
              <li>
                Built Python and Django backend services for global pricing,
                planning, and inventory workflows, processing 1.1M data
                records daily and increasing asynchronous job-processing
                throughput by 37%.
              </li>
              <li>
                Built REST APIs and background jobs with Celery, RabbitMQ,
                PostgreSQL, and Redis for teams in 100+ countries, reducing
                completion time by 48% and backlog by 78%.
              </li>
              <li>
                Containerized services with Docker, deployed them on GCP and
                Kubernetes, and improved GitHub Actions pipelines, reducing
                build and regression-testing time by 60%.
              </li>
              <li>
                Improved production reliability with OpenTelemetry tracing,
                monitoring, alerts, and incident runbooks, reducing MTTR by
                40% and expanding issue detection coverage by 34%.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-black/30 border-0 backdrop-blur-2xl drop-shadow-2xl">
          <CardHeader>
            <div className="flex items-start justify-between gap-3">
              <CardTitle className="text-2xl font-semibold mb-2">
                Software Engineering Intern at Colgate-Palmolive
              </CardTitle>
              <Badge
                variant="outline"
                className="border-[#e2b714] text-[#e2b714] whitespace-nowrap"
              >
                −32% regressions
              </Badge>
            </div>
            <p className="text-sm">February 2022 – July 2022 | Mumbai, India</p>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-6">
              <li>
                Built Django REST APIs and SQL validation tools for pricing
                and inventory updates, reducing production regressions by 32%
                and preventing 14 production incidents.
              </li>
              <li>
                Added automated tests and CI checks for backend workflows,
                helping engineers catch regressions earlier and release
                shared services more reliably.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
