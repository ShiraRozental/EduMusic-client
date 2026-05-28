import { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilters } from "../songsSlice";
import { useGetAllTagsQuery } from "../songsApi";
import type { RootState } from "../../../app/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, X } from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function SongSearchBar() {
  const dispatch = useDispatch();
  const currentFilters = useSelector((state: RootState) => state.songs.filters);

  const [title, setTitle] = useState(currentFilters.title ?? "");
  const [artist, setArtist] = useState(currentFilters.artist ?? "");
  const [tagOpen, setTagOpen] = useState(false);
  const [tagSearch, setTagSearch] = useState("");
  const [selectedTagId, setSelectedTagId] = useState<number | undefined>(currentFilters.tagId);
  const [selectedTagName, setSelectedTagName] = useState<string>("");

  const { data: allTags = [] } = useGetAllTagsQuery();

  const filteredTags = useMemo(() => {
    if (!tagSearch) return allTags;
    return allTags.filter((t) =>
      t.tagName.toLowerCase().includes(tagSearch.toLowerCase())
    );
  }, [allTags, tagSearch]);

  // חיפוש מיידי בכל שינוי
  const handleTitleChange = (value: string) => {
    setTitle(value);
    dispatch(setFilters({
      ...(value && { title: value }),
      ...(artist && { artist }),
      ...(selectedTagId && { tagId: selectedTagId }),
    }));
  };

  const handleArtistChange = (value: string) => {
    setArtist(value);
    dispatch(setFilters({
      ...(title && { title }),
      ...(value && { artist: value }),
      ...(selectedTagId && { tagId: selectedTagId }),
    }));
  };

  const handleTagSelect = (tagId: number, tagName: string) => {
    setSelectedTagId(tagId);
    setSelectedTagName(tagName);
    setTagOpen(false);
    setTagSearch("");
    dispatch(setFilters({
      ...(title && { title }),
      ...(artist && { artist }),
      tagId,
    }));
  };

  const handleClearTag = () => {
    setSelectedTagId(undefined);
    setSelectedTagName("");
    dispatch(setFilters({
      ...(title && { title }),
      ...(artist && { artist }),
    }));
  };

  const handleReset = () => {
    setTitle("");
    setArtist("");
    setSelectedTagId(undefined);
    setSelectedTagName("");
    dispatch(setFilters({}));
  };

  const hasFilters = title || artist || selectedTagId;

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl border border-slate-700 bg-slate-900">
      {/* שורת חיפוש */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="חיפוש לפי שם שיר..."
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="pr-9 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
          />
        </div>
        <div className="relative flex-1">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="חיפוש לפי אמן..."
            value={artist}
            onChange={(e) => handleArtistChange(e.target.value)}
            className="pr-9 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* שורת תגיות */}
      <div className="flex items-center gap-2 flex-wrap">
        <Popover open={tagOpen} onOpenChange={setTagOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="text-sm border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              {selectedTagName ? `תגית: ${selectedTagName}` : "סינון לפי תגית"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-56 p-0" align="start">
            <Command>
              <CommandInput
                placeholder="חפשי תגית..."
                value={tagSearch}
                onValueChange={setTagSearch}
              />
              <CommandList>
                <CommandEmpty>לא נמצאו תגיות</CommandEmpty>
                <CommandGroup>
                  {filteredTags.map((tag) => (
                    <CommandItem
                      key={tag.tagId}
                      onSelect={() => handleTagSelect(tag.tagId, tag.tagName)}
                    >
                      {tag.tagName}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {selectedTagName && (
          <Badge
            variant="secondary"
            className="cursor-pointer bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30"
            onClick={handleClearTag}
          >
            {selectedTagName}
            <X className="w-3 h-3 mr-1" />
          </Badge>
        )}

        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="text-slate-400 hover:text-white hover:bg-slate-700 gap-1"
          >
            <X className="w-3.5 h-3.5" />
            נקה הכל
          </Button>
        )}
      </div>
    </div>
  );
}