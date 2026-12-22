'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { AutomationBuild } from '@/lib/site/automations';
import { useHydratedReducedMotion } from '@/lib/site/motion';

const Demo = dynamic(() => import('./demo/n8n-demo').then((m) => m.WorkflowDemo), { ssr: false });

/** The build, runnable on sample data. Its code and layout load as the reader gets near it. */
export function WorkflowDemo({ build }: { build: AutomationBuild }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const reduced = useHydratedReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: '600px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="workflow-demo min-h-[600px]">
      {near ? (
        <Demo slug={build.slug} platform={build.platform} alt={`${build.automation.job} workflow`} reduced={reduced} />
      ) : null}
    </div>
  );
}
