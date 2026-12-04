import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import Suspense from "@/components/layout/suspense";

export default function UserManagementPage() {
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">
          User Management
        </h2>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>User Management</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <Card className="ring-0">
        <CardHeader>
          {/* <CardTitle>User List</CardTitle> */}
          <CardTitle title="User List" />
          <Button size={"default"} className="bg-blue-400 hover:bg-blue-500">
            <PlusIcon className="mr-2 size-2" />
            Create User
          </Button>
        </CardHeader>
        <hr className="mb-4 border-grey-200 dark:border-gray-800" />
        <CardContent>
          {/* <Suspense isLoading={true}></Suspense> */}
        </CardContent>
      </Card>
    </div>
  );
}
