import { Box, Flex, Grid } from "@radix-ui/themes";
import { notFound } from "next/navigation";
import { cache } from "react";
import { auth } from "@/auth";
import prisma from "@/prisma/client";
import AssigneeSelect from "./AssigneeSelect";
import DeleteIssueButton from "./DeleteIssueButton";
import EditIssueButton from "./EditIssueButton";
import IssueDetails from "./IssueDetails";

const fetchUser = cache(async (issueId: number) => {
  // Ensure we don't call Prisma if the ID is invalid
  if (!issueId || Number.isNaN(issueId)) return null;

  return prisma.issue.findUnique({
    where: { id: issueId },
  });
});

const IssueDetailPage = async ({ params }: PageProps<"/issues/[id]">) => {
  const session = await auth();
  const { id } = await params;
  const issueId = parseInt(id, 10);

  const issue = await fetchUser(issueId);

  if (!issue) notFound();

  return (
    <Grid columns={{ initial: "1", sm: "5" }} gap="5">
      <Box className="md:col-span-4">
        <IssueDetails issue={issue} />
      </Box>
      {session && (
        <Box>
          <Flex direction="column" gap="4">
            <AssigneeSelect issue={issue} />
            <EditIssueButton issueId={issue.id} />
            <DeleteIssueButton issueId={issue.id} />
          </Flex>
        </Box>
      )}
    </Grid>
  );
};

export async function generateMetadata({ params }: PageProps<"/issues/[id]">) {
  const { id } = await params;
  const issue = await fetchUser(parseInt(id, 10));

  return {
    title: issue?.title,
    description: `Details of issue ${issue?.id}`,
  };
}

export default IssueDetailPage;
