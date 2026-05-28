import { apiSlice } from "../../api/apiSlice";
import type { StudentDto, AddStudentDto } from "../../types/user.types";

export const usersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // GET /api/User
    getAllStudents: builder.query<StudentDto[], void>({
      query: () => "/User",
      providesTags: ["Student"],
    }),

    // POST /api/User
    addStudents: builder.mutation<void, AddStudentDto[]>({
      query: (dtos) => ({
        url: "/User",
        method: "POST",
        body: dtos,
      }),
      invalidatesTags: ["Student"],
    }),

    // DELETE /api/User/{id}
    deleteStudent: builder.mutation<void, number>({
      query: (id) => ({
        url: `/User/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Student"],
    }),

    // POST /api/User/import-excel
    importExcel: builder.mutation<void, FormData>({
      query: (formData) => ({
        url: "/User/import-excel",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Student"],
    }),
  }),
});

export const {
  useGetAllStudentsQuery,
  useAddStudentsMutation,
  useDeleteStudentMutation,
  useImportExcelMutation,
} = usersApi;