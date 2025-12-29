import { type NextRequest, NextResponse } from "next/server";
import { Status } from "@/app/lib/enums";
import { auth } from "@/auth";
import prisma from "@/prisma/client";
import { issueSchema } from "../../validationSchemas";

export async function POST(request: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({}, { status: 401 });

  const body = await request.json();
  const validation = issueSchema.safeParse(body);
  if (!validation.success)
    return NextResponse.json(validation.error.format(), { status: 400 });

  const newIssue = await prisma.issue.create({
    data: {
      title: body.title,
      description: body.description,
      status: Status.OPEN,
    },
  });

  return NextResponse.json(newIssue, { status: 201 });
}
