type SearchFormProps = {
  action: string;
  defaultValue?: string;
  placeholder?: string;
};

export function SearchForm({
  action,
  defaultValue,
  placeholder = "搜索电影标题、类型或你想看的氛围...",
}: SearchFormProps) {
  return (
    <form action={action} className="flex flex-col gap-3 sm:flex-row">
      <input
        type="search"
        name="query"
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="h-12 flex-1 rounded-full border border-white/60 bg-white/80 px-5 text-sm outline-none ring-0 placeholder:text-muted focus:border-primary"
      />
      <button
        type="submit"
        className="h-12 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_12px_24px_rgba(179,59,34,0.22)]"
      >
        搜索
      </button>
    </form>
  );
}
