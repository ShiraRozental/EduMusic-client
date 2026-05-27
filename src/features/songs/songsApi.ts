import { apiSlice } from "../../api/apiSlice";
import type { CategoryDto } from "../../types/category.types";
import type {
  SongSearchResultDto,
  SongSearchParams,
  TagDto,
  SongStatus,
} from "../../types/song.types";

export const songsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // GET /Song/search
    searchSongs: builder.query<SongSearchResultDto[], SongSearchParams>({
      query: (params) => ({
        url: "/Song/search",
        params,
      }),
      providesTags: ["Songs"],
    }),

    // GET /Song/{songId}/status
    getSongStatus: builder.query<{ status: SongStatus }, number>({
      query: (songId) => `/Song/${songId}/status`,
      providesTags: ["SongStatus"],
    }),

    // GET /Song/tags
    getAllTags: builder.query<TagDto[], void>({
      query: () => "/Song/tags",
      providesTags: ["Tags"],
    }),

    // POST /Song/upload
    uploadSong: builder.mutation<SongSearchResultDto, FormData>({
      query: (formData) => ({
        url: "/Song/upload",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Songs", "SongStatus"],
    }),

    // PATCH /Song/{songId}/category
    updateSongCategory: builder.mutation<
      void,
      { songId: number; categoryId: number }
    >({
      query: ({ songId, categoryId }) => ({
        url: `/Song/${songId}/category`,
        method: "PATCH",
        body: { newCategoryId: categoryId },
      }),
      invalidatesTags: ["Songs"],
    }),

    getAllCategories: builder.query<CategoryDto[], void>({
      query: () => "/Category",
      providesTags: ["Categories"],
    }),
  }),
});

export const {
  useSearchSongsQuery,
  useGetSongStatusQuery,
  useGetAllTagsQuery,
  useUploadSongMutation,
  useUpdateSongCategoryMutation,
  useGetAllCategoriesQuery,
} = songsApi;
