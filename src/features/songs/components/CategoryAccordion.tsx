import { AdminSongCard } from "./AdminSongCard";
import type { CategoryDto, CategoryTreeNode } from "../../../types/category.types";
import type { SongSearchResultDto } from "../../../types/song.types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { FolderOpen } from "lucide-react";

interface CategoryAccordionProps {
  nodes: CategoryTreeNode[];
  songsByCategory: Map<string, SongSearchResultDto[]>;
  allCategories: CategoryDto[];
  depth?: number;
}

export function CategoryAccordion({
  nodes,
  songsByCategory,
  allCategories,
  depth = 0,
}: CategoryAccordionProps) {
  if (nodes.length === 0) return null;

  return (
    <Accordion
      type="multiple"
      className={depth > 0 ? "mr-4 border-r border-slate-700/50 pr-3" : ""}
    >
      {nodes.map((node) => {
        const songs = songsByCategory.get(node.categoryName) ?? [];

        return (
          <AccordionItem
            key={node.categoryID}
            value={String(node.categoryID)}
            className="border-slate-700/50"
          >
            <AccordionTrigger className="hover:no-underline py-3 px-2 hover:bg-slate-800/50 rounded-lg">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="text-sm font-medium text-slate-200">
                  {node.categoryName}
                </span>
                {songs.length > 0 && (
                  <Badge
                    variant="secondary"
                    className="text-xs px-1.5 py-0 bg-slate-700 text-slate-300"
                  >
                    {songs.length}
                  </Badge>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-2 !overflow-visible data-[state=open]:overflow-visible">
              {/* תת-קטגוריות */}
              {node.children.length > 0 && (
                <CategoryAccordion
                  nodes={node.children}
                  songsByCategory={songsByCategory}
                  allCategories={allCategories}
                  depth={depth + 1}
                />
              )}
              {/* שירים */}
              {songs.length > 0 && (
                <div className="flex flex-col gap-1.5 mt-1">
                  {songs.map((song) => (
                    <AdminSongCard
                      key={song.songID}
                      song={song}
                      allCategories={allCategories}
                    />
                  ))}
                </div>
              )}
              {node.children.length === 0 && songs.length === 0 && (
                <p className="text-xs text-slate-500 px-2 py-1">
                  אין שירים בקטגוריה זו
                </p>
              )}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}