import Form from "next/form";

type SearchFormProps = {
  query: string;
};

export function SearchForm({ query }: SearchFormProps) {
  return (
    <Form action="/search" className="flex flex-col gap-3 sm:flex-row">
      <input
        type="search"
        name="query"
        placeholder="Search for a movie..."
        defaultValue={query}
        aria-label="Search for a movie"
        className="w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-gray-400"
      />

      <button
        type="submit"
        className="rounded-lg bg-white px-5 py-3 font-medium text-black transition hover:bg-gray-200"
      >
        Search
      </button>
    </Form>
  );
}