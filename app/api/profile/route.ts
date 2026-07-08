import { NextResponse } from "next/server";
import {
  profile,
  skillGroups,
  projects,
  education,
  certifications,
} from "@/lib/data";

export async function GET() {
  return NextResponse.json({
    name: profile.name,
    title: profile.title,
    location: profile.location,
    email: profile.email,
    github: profile.github,
    linkedin: profile.linkedin,
    summary: profile.summary,
    skills: skillGroups,
    projects: projects.map((p) => ({
      name: p.name,
      description: p.description,
      stack: p.stack,
      github: p.github,
      live: p.live ?? null,
    })),
    education,
    certifications,
  });
}
