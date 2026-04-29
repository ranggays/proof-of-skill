import { NextRequest, NextResponse } from "next/server";
import { readFileSync, writeFileSync } from "fs";
import { join } from "path";

const DB_PATH = join(process.cwd(), 'src/data/submissions.json');

function readSubmissions() {
  try {
    return JSON.parse(readFileSync(DB_PATH, 'utf-8'));
  } catch {
    return []
  }
}

function writeSubmissions(data: any[]) {
  writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  const body = await req.json();

  const submissions = readSubmissions();
  const index = submissions.findIndex((s: any) => s.id === id);

  if (index === -1) {
    return NextResponse.json({ error: 'Submission tidak ditemukan' }, { status: 404 })
  }

  submissions[index] = {
    ...submissions[index],
    status: body.status,
    proofHash: body.proofHash ?? submissions[index].proofHash,
    reviewedAt: Date.now(),
  };

  writeSubmissions(submissions);
  return NextResponse.json(submissions[index]);
}