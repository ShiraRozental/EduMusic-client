import { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilters } from "../songsSlice";
import { useGetAllTagsQuery } from "../songsApi";
import type { RootState } from "../../../app/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  const [selectedTagId, setSelectedTagId] = useState<number | undefined>(
    currentFilters.tagId,
  );
  const [selectedTagName, setSelectedTagName] = useState<string>("");

  const { data: allTags = [] } = useGetAllTagsQuery();

  const filteredTags = useMemo(() => {
    if (!tagSearch) return allTags;
    return allTags.filter((t) =>
      t.tagName.toLowerCase().includes(tagSearch.toLowerCase()),
    );
  }, [allTags, tagSearch]);

  const handleSearch = () => {
    dispatch(
      setFilters({
        ...(title && { title }),
        ...(artist && { artist }),
        ...(selectedTagId && { tagId: selectedTagId }),
      }),
    );
  };

  const handleClearTag = () => {
    setSelectedTagId(undefined);
    setSelectedTagName("");
  };

  const handleReset = () => {
    setTitle("");
    setArtist("");
    handleClearTag();
    dispatch(setFilters({}));
  };

  return (
    <div className="flex flex-col gap-3 p-4 border rounded-lg bg-card">
      <div className="flex gap-2">
        <Input
          placeholder="חיפוש לפי שם שיר..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <Input
          placeholder="חיפוש לפי אמן..."
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {/* Autocomplete תגיות */}
        <Popover open={tagOpen} onOpenChange={setTagOpen}>
          <PopoverTrigger asChild>
            <Button variant="outline" className="text-sm">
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
                      onSelect={() => {
                        setSelectedTagId(tag.tagId);
                        setSelectedTagName(tag.tagName);
                        setTagOpen(false);
                        setTagSearch("");
                      }}
                    >
                      {tag.tagName}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {/* תגית נבחרת */}
        {selectedTagName && (
          <Badge
            variant="secondary"
            className="cursor-pointer"
            onClick={handleClearTag}
          >
            {selectedTagName} ✕
          </Badge>
        )}

        <Button onClick={handleSearch}>חפש</Button>
        <Button variant="ghost" onClick={handleReset}>
          נקה
        </Button>
      </div>
    </div>
  );
}
