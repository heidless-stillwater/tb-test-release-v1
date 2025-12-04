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
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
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
  LayoutGrid,
  List,
  ChevronDown,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";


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
    thumbnailUrl: "https://picsum.photos/seed/logo-final/400/300",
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
  document: <FileText className="h-10 w-10 text-muted-foreground" />,
  image: <FileImage className="h-10 w-10 text-muted-foreground" />,
  archive: <FileArchive className="h-10 w-10 text-muted-foreground" />,
  other: <File className="h-10 w-10 text-muted-foreground" />,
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

type ViewMode = "list" | "grid";
type GridDensity = 'compact' | 'default' | 'comfortable';

const gridDensityClasses: Record<GridDensity, string> = {
  compact: 'grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8',
  default: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
  comfortable: 'grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
};

export default function FileManagerPage() {
  const { toast } = useToast();
  const [files, setFiles] = useState<FileItem[]>(initialFiles);
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [gridDensity, setGridDensity] = useState<GridDensity>('default');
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

  const handleDelete = (fileId: string) => {
    const fileToDelete = files.find((f) => f.id === fileId);
    if (!fileToDelete) return;

    setFiles((prevFiles) => prevFiles.filter((file) => file.id !== fileId));
    toast({
      title: "File Deleted",
      description: `"${fileToDelete.name}" has been deleted.`,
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
          id: `${file.name}-${Date.now()}`,
          name: file.name,
          type: fileType,
          size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
          modified: new Date().toISOString().split("T")[0],
          content: e.target?.result,
          thumbnailUrl:
            fileType === "image" && e.target?.result
              ? URL.createObjectURL(new Blob([e.target.result], {type: file.type}))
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
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <h1 className="text-3xl font-bold font-headline">File Manager</h1>
        <div className="flex items-center gap-2">
           <div className="flex items-center gap-1 rounded-md bg-muted p-1">
             <Button
              variant={viewMode === 'list' ? 'secondary' : 'ghost'}
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                  size="sm"
                  className="h-8 px-2"
                >
                  <LayoutGrid className="h-4 w-4" />
                  <ChevronDown className="h-4 w-4 ml-1 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger>
                    <span>Grid View</span>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent>
                    <DropdownMenuRadioGroup value={gridDensity} onValueChange={(value) => { setViewMode('grid'); setGridDensity(value as GridDensity); }}>
                      <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="default">Default</DropdownMenuRadioItem>
                      <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <Button onClick={handleUploadClick}>
            <Upload className="mr-2 h-4 w-4" />
            Upload File
          </Button>
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {viewMode === "list" ? (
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
                            onClick={() => handleDelete(file.id)}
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
      ) : (
        <div className={cn("grid gap-4", gridDensityClasses[gridDensity])}>
          {files.map((file) => (
            <Card key={file.id} className="group flex flex-col">
                <CardHeader className="p-0 relative">
                  <div className="aspect-[4/3] w-full">
                     {file.thumbnailUrl ? (
                        <Image
                          src={file.thumbnailUrl}
                          alt={`${file.name} thumbnail`}
                          fill
                          className="rounded-t-lg object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-muted rounded-t-lg">
                          {fileIcons[file.type]}
                        </div>
                      )}
                  </div>
                   <div className="absolute top-2 right-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 bg-black/20 hover:bg-black/40 text-white hover:text-white">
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
                            onClick={() => handleDelete(file.id)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                </CardHeader>
                <CardContent className="p-3 flex-grow">
                   <p className="font-medium text-sm truncate" title={file.name}>{file.name}</p>
                </CardContent>
                <CardFooter className="p-3 pt-0 text-xs text-muted-foreground flex justify-between">
                    <span>{file.size}</span>
                    <span>{file.modified}</span>
                </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
