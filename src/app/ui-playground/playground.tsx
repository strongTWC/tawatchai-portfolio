"use client";

import { useState } from "react";
import { Download, Search, X } from "lucide-react";
import { ProjectCard } from "@/components/project-card/project-card";
import { ArrowButton } from "@/components/ui/arrow-button";
import { Button, IconButton } from "@/components/ui/button";
import { Metric } from "@/components/ui/metric";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { TypeBadge, ValidationBadge } from "@/components/ui/tag";
import { HR_ROLES, type ValidationStatus } from "@/data/hr-evidence";
import { projectHighlights, projectSummaries } from "@/data/project-summaries";
import { hrRoleLabel } from "@/i18n/labels-d8";
import { validationLabel } from "@/i18n/labels";
import { T } from "@/lib/i18n/t";
import type { Project, ProjectType } from "@/types/project";

const TYPES: ProjectType[] = ["Historical Experience", "Portfolio Demonstration", "Proposed Framework"];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-hairline py-10">
      <h2 lang="en" className="mb-6 font-serif text-2xl tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

export function Playground({ projects }: { projects: Project[] }) {
  const [role, setRole] = useState("all");
  const [on, setOn] = useState(true);
  const [loading, setLoading] = useState(true);
  const featured = projects.find((p) => p.id === "p02");
  const samples = TYPES.map((t) => projects.find((p) => p.projectType === t && p.id !== "p02")).filter((p): p is Project => !!p);

  return (
    <div data-testid="ui-playground" className="mx-auto max-w-7xl px-6 pb-24 pt-28 sm:px-10 sm:pt-36 lg:px-16">
      <h1 lang="en" className="font-serif text-4xl font-light tracking-tight">UI Playground</h1>
      <p className="mt-4 max-w-2xl text-stone">
        <T en="Preview only. This page is removed before merge." th="ใช้ดูใน Preview เท่านั้น จะลบหน้านี้ก่อน Merge" />
      </p>

      <div className="mt-10">
        <Block title="Buttons">
          <div className="flex flex-wrap items-center gap-4">
            <ArrowButton href="/hr"><T en="Primary link" th="ลิงก์หลัก" /></ArrowButton>
            <ArrowButton href="/projects" variant="secondary"><T en="Secondary link" th="ลิงก์รอง" /></ArrowButton>
            <ArrowButton href="/toolkit" variant="tertiary"><T en="Tertiary link" th="ลิงก์ข้อความ" /></ArrowButton>
            <Button><Download className="h-4 w-4" aria-hidden /><T en="Primary action" th="ปุ่มหลัก" /></Button>
            <Button variant="secondary" size="sm"><T en="Small, 44px" th="ปุ่มเล็ก 44px" /></Button>
            <IconButton label="Search"><Search className="h-[18px] w-[18px]" aria-hidden /></IconButton>
            <IconButton label="Close" disabled><X className="h-[18px] w-[18px]" aria-hidden /></IconButton>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button disabled><T en="Disabled" th="ใช้งานไม่ได้" /></Button>
            <Button variant="secondary" disabled><T en="Disabled" th="ใช้งานไม่ได้" /></Button>
            <Button loading={loading} data-testid="pg-loading"><T en="Loading" th="กำลังโหลด" /></Button>
            <Button variant="tertiary" onClick={() => setLoading((v) => !v)}><T en="Switch loading" th="สลับสถานะโหลด" /></Button>
            <Button variant="secondary" pressed={on} onClick={() => setOn((v) => !v)} data-testid="pg-toggle"><T en="Toggle" th="ปุ่มเปิด/ปิด" /></Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-4 bg-ink-deep p-6">
            <ArrowButton href="/contact" variant="inverse"><T en="On dark, primary" th="ปุ่มหลักบนพื้นเข้ม" /></ArrowButton>
            <ArrowButton href="/projects" variant="inverse-secondary"><T en="On dark, secondary" th="ปุ่มรองบนพื้นเข้ม" /></ArrowButton>
          </div>
        </Block>

        <Block title="Filter">
          <SegmentedControl
            label="Role"
            value={role}
            onChange={setRole}
            options={[
              { value: "all", label: <T en="All roles" th="ทุกตำแหน่ง" /> },
              ...HR_ROLES.map((r) => ({ value: r.id as string, label: <T en={r.label} th={hrRoleLabel[r.id]} /> })),
            ]}
          />
        </Block>

        <Block title="Status badges">
          <div className="flex flex-wrap gap-3">{TYPES.map((t) => <TypeBadge key={t} type={t} />)}</div>
          <div className="mt-4 flex flex-wrap gap-3">
            {(Object.keys(validationLabel) as ValidationStatus[]).map((v) => <ValidationBadge key={v} status={v} />)}
          </div>
        </Block>

        <Block title="Metrics">
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <Metric size="lg" value="15+" label={<T en="Years in retail" th="ปีในงานค้าปลีก" />} />
            <Metric size="lg" value="10" label={<T en="Years at CHANEL" th="ปีที่ CHANEL" />} />
            <Metric
              value="40"
              approximate
              label={<T en="Team size" th="ขนาดทีม (คน)" />}
              context={<T en="With a context line" th="พร้อมบรรทัดอธิบาย" />}
            />
          </dl>
        </Block>

        <Block title="Card: featured">
          {featured && <ProjectCard project={featured} variant="featured" highlight={projectHighlights[featured.id]} />}
        </Block>
        <Block title="Card: standard">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {samples.map((p) => <ProjectCard key={p.id} project={p} summary={projectSummaries[p.id]} />)}
          </div>
        </Block>
        <Block title="Card: compact">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {samples.map((p) => <ProjectCard key={p.id} project={p} summary={projectSummaries[p.id]} variant="compact" />)}
          </div>
        </Block>
      </div>
    </div>
  );
}
