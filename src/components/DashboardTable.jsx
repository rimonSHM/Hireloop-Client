"use client";

import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Tooltip,
  Button,
} from "@heroui/react";

import {
  EyeIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

const jobs = [
  {
    _id: "1",
    jobTitle: "Frontend Developer",
    jobCategory: "Technology",
    jobType: "Full-time",
    location: "Dhaka",
    deadline: "2026-07-15",
    status: "active",
  },
];

export default function DashboardTable() {
  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "success";
      case "draft":
        return "warning";
      case "closed":
        return "danger";
      default:
        return "default";
    }
  };

  return (
    <Table aria-label="Jobs table">
      <TableHeader>
        <TableColumn>JOB TITLE</TableColumn>
        <TableColumn>TYPE</TableColumn>
        <TableColumn>LOCATION</TableColumn>
        <TableColumn>DEADLINE</TableColumn>
        <TableColumn>STATUS</TableColumn>
        <TableColumn>ACTIONS</TableColumn>
      </TableHeader>

      <TableBody>
        {jobs.map((job) => (
          <TableRow key={job._id}>
            <TableCell>{job.jobTitle}</TableCell>
            <TableCell>{job.jobType}</TableCell>
            <TableCell>{job.location}</TableCell>
            <TableCell>{job.deadline}</TableCell>

            <TableCell>
              <Chip
                color={getStatusColor(job.status)}
                size="sm"
                variant="flat"
              >
                {job.status}
              </Chip>
            </TableCell>

            <TableCell>
              <div className="flex gap-2">
                <Tooltip content="View">
                  <Button isIconOnly size="sm" variant="light">
                    <EyeIcon className="h-4 w-4" />
                  </Button>
                </Tooltip>

                <Tooltip content="Edit">
                  <Button isIconOnly size="sm" variant="light">
                    <PencilSquareIcon className="h-4 w-4" />
                  </Button>
                </Tooltip>

                <Tooltip content="Delete">
                  <Button
                    isIconOnly
                    size="sm"
                    color="danger"
                    variant="light"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </Button>
                </Tooltip>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}