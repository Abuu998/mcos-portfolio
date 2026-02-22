import { WINDOW_CONFIG } from "@/constants";

export interface NavLink {
  id: string | number;
  name: string;
  type: string;
}

export interface IconAndGallery {
  id: string | number;
  img: string;
}

export interface TechStack {
  category: string;
  items: string[];
}

export interface DockApp {
  id: string | number;
  name: string;
  icon: string;
  canOpen: boolean;
}

export interface BlogPost {
  id: string | number;
  date: string | Date | number;
  title: string;
  image: string;
  link: string;
}

export interface Social {
  id: string | number;
  text: string;
  icon: string;
  bg: string;
  link: string;
}

export interface PhotoLink {
  id: string | number;
  icon: string;
  title: string;
}

export type FileKind = "folder" | "file";
export type FileType = "txt" | "img" | "url" | "fig" | "pdf";

export interface ProjectChildren {
  id: string | number;
  name: string;
  icon: string;
  kind: FileKind;
  fileType: FileType;
  position: string;
  href?: string;
  imageUrl?: string;
  description?: string[];
}

export interface Project {
  id: string | number;
  name: string;
  icon: string;
  kind: FileKind;
  position: string;
  windowPosition?: string; // optional: Finder window position
  children?: ProjectChildren[];
}

export interface Location {
  id: string | number;
  type: string;
  name: string;
  icon: string;
  kind: FileKind;
  children: Project[];
}

export type AboutLocation = Location & {
  children: ({
    fileType: FileType;
    imageUrl: string;
    subtitle?: string;
    description?: string[];
  } & Omit<Project, "children">)[];
};

export type ResumeLocation = Location & {
  children: (Omit<Project, "windowPosition" | "children"> & {
    fileType: FileType;
  })[];
};

export type WindowConfig = typeof WINDOW_CONFIG;
