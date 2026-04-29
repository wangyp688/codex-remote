export function formatReleaseDate(value: string) {
  if (!value) {
    return "上映日期未知";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function formatRuntime(minutes: number | null) {
  if (!minutes) {
    return "片长未知";
  }

  const hours = Math.floor(minutes / 60);
  const restMinutes = minutes % 60;

  if (!hours) {
    return `${restMinutes} 分钟`;
  }

  return `${hours} 小时 ${restMinutes} 分钟`;
}
