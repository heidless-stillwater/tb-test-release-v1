"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreVertical,
  Upload,
  Download,
  Trash2,
  FileText,
  FileImage,
  FileArchive,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

type FileItem = {
  id: string;
  name: string;
  type: "document" | "image" | "archive";
  size: string;
  modified: string;
};

const mockFiles: FileItem[] = [
  {
    id: "1",
    name: "Project-Proposal.docx",
    type: "document",
    size: "2.3 MB",
    modified: "2024-05-10",
  },
  {
    id: "2",
    name: "design-mockups.zip",
    type: "archive",
    size: "15.7 MB",
    modified: "2024-05-09",
  },
  {
    id: "3",
    name: "logo-final.png",
    type: "image",
    size: "850 KB",
    modified: "2024-05-08",
  },
  {
    id: "4",
    name: "meeting-notes.txt",
    type: "document",
    size: "12 KB",
    modified: "2024-05-11",
  },
];

const fileIcons = {
  document: <FileText className="h-5 w-5 text-muted-foreground" />,
  image: <FileImage className="h-5 w-5 text-muted-foreground" />,
  archive: <FileArchive className="h-5 w-5 text-muted-foreground" />,
};

export default function FileManagerPage() {
  const { toast } = useToast();

  const handleAction = (action: string, fileName: string) => {
    toast({
      title: `${action} Initiated`,
      description: `Your action for "${fileName}" is being processed.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold font-headline">File Manager</h1>
        <Button>
          <Upload className="mr-2 h-4 w-4" />
          Upload File
        </Button>
      </div>

      <Card className="shadow-lg">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]"></TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Type</TableHead>
                <TableHead className="hidden sm:table-cell">Size</TableHead>
                <TableHead className="hidden md:table-cell">Last Modified</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockFiles.map((file) => (
                <TableRow key={file.id}>
                  <TableCell>{fileIcons[file.type]}</TableCell>
                  <TableCell className="font-medium">{file.name}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Badge variant="outline" className="capitalize">{file.type}</Badge>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{file.size}</TableCell>
                  <TableCell className="hidden md:table-cell">{file.modified}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => handleAction("Download", file.name)}
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onClick={() => handleAction("Delete", file.name)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}

// Minimal card component for layout consistency
function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-lg border bg-card text-card-foreground ${className}`}
      {...props}
    />
  );
}
