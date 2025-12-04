"use client";

import { useRef, useState } from "react";
import Image from "next/image";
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
  File,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

type FileItem = {
  id: string;
  name: string;
  type: "document" | "image" | "archive" | "other";
  size: string;
  modified: string;
  content?: string | ArrayBuffer | null;
  thumbnailUrl?: string;
};

const initialFiles: FileItem[] = [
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
    thumbnailUrl: "https://picsum.photos/seed/logo-final/40/40",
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
  other: <File className="h-5 w-5 text-muted-foreground" />,
};

function getFileType(
  fileName: string
): "document" | "image" | "archive" | "other" {
  const extension = fileName.split(".").pop()?.toLowerCase();
  if (!extension) return "other";
  if (["png", "jpg", "jpeg", "gif", "svg"].includes(extension)) return "image";
  if (["doc", "docx", "pdf", "txt"].includes(extension)) return "document";
  if (["zip", "rar", "7z"].includes(extension)) return "archive";
  return "other";
}

export default function FileManagerPage() {
  const { toast } = useToast();
  const [files, setFiles] = useState<FileItem[]>(initialFiles);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDownload = (file: FileItem) => {
    if (file.content) {
      const blob = new Blob([file.content]);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({
        title: "Download Started",
        description: `Downloading "${file.name}".`,
      });
    } else {
      // Mock download for initial files
      const mockContent = `This is a mock file for ${file.name}.`;
      const blob = new Blob([mockContent], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({
        title: "Mock Download",
        description: `A mock version of "${file.name}" has been downloaded.`,
      });
    }
  };

  const handleAction = (action: string, fileName: string) => {
    toast({
      title: `${action} Initiated`,
      description: `Your action for "${fileName}" is being processed.`,
    });
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const fileType = getFileType(file.name);
        const newFile: FileItem = {
          id: (files.length + 1).toString(),
          name: file.name,
          type: fileType,
          size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
          modified: new Date().toISOString().split("T")[0],
          content: e.target?.result,
          thumbnailUrl:
            fileType === "image" && e.target?.result
              ? URL.createObjectURL(new Blob([e.target.result]))
              : undefined,
        };
        setFiles((prevFiles) => [newFile, ...prevFiles]);
        toast({
          title: "File Uploaded",
          description: `"${file.name}" has been successfully uploaded.`,
        });
      };
      reader.readAsArrayBuffer(file);
    }
    if (event.target) {
      event.target.value = "";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold font-headline">File Manager</h1>
        <Button onClick={handleUploadClick}>
          <Upload className="mr-2 h-4 w-4" />
          Upload File
        </Button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <Card className="shadow-lg">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Preview</TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Type</TableHead>
                <TableHead className="hidden sm:table-cell">Size</TableHead>
                <TableHead className="hidden md:table-cell">
                  Last Modified
                </TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {files.map((file) => (
                <TableRow key={file.id}>
                  <TableCell>
                    {file.thumbnailUrl ? (
                      <Image
                        src={file.thumbnailUrl}
                        alt={`${file.name} thumbnail`}
                        width={40}
                        height={40}
                        className="rounded-md object-cover w-10 h-10"
                      />
                    ) : (
                      <div className="w-10 h-10 flex items-center justify-center bg-muted rounded-md">
                        {fileIcons[file.type]}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">{file.name}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    <Badge variant="outline" className="capitalize">
                      {file.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {file.size}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {file.modified}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleDownload(file)}>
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
