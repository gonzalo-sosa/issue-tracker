import { Flex } from "@radix-ui/themes";
import type { Metadata } from "next";
import Pagination from "@/app/components/Pagination";
import { Status } from "@/app/lib/enums";
import prisma from "@/prisma/client";
import IssueActions from "./IssueActions";
import IssueTable, { columnNames, type IssueQuery } from "./IssueTable";

const IssuesPage = async ({ searchParams }: PageProps<"/issues/list">) => {
  const statuses = Object.values(Status);
  const sp = (await searchParams) as unknown as IssueQuery;
  const status = statuses.includes(sp.status) ? sp.status : undefined;
  const where = { status };

  const orderBy = columnNames.includes(sp.orderBy)
    ? { [sp.orderBy]: "asc" }
    : undefined;

  const page = parseInt(sp.page, 10) || 1;
  const pageSize = 10;

  const issues = await prisma.issue.findMany({
    where,
    orderBy,
    skip: (page - 1) * pageSize,
    take: pageSize,
  });

  const issueCount = await prisma.issue.count({ where });

  return (
    <Flex direction="column" gap="3">
      <IssueActions />
      <IssueTable searchParams={sp} issues={issues} />
      <Pagination
        pageSize={pageSize}
        currentPage={page}
        itemCount={issueCount}
      />
    </Flex>
  );
};

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Issue Tracker - Issue List",
  description: "View all project issues",
};

export default IssuesPage;
