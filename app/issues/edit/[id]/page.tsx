import { notFound } from "next/navigation";
import prisma from "@/prisma/client";
import IssueForm from "../../_components/DynamicIssueForm";

const EditIssuePage = async ({ params }: PageProps<"/issues/edit/[id]">) => {
  const ps = await params;
  const issue = await prisma.issue.findUnique({
    where: { id: parseInt(ps.id, 10) },
  });

  if (!issue) notFound();

  return <IssueForm issue={issue} />;
};

export default EditIssuePage;
