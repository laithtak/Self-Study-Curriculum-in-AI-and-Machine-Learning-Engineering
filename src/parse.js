export function parseWeeks(markdown, semesters) {
  const sections = [
    ...markdown.matchAll(/^## ([4-7])\. Semester [1-4]:[^\n]+/gm),
  ];
  return sections.map((match, si) => {
    const body = markdown.slice(
      match.index,
      sections[si + 1]?.index ?? markdown.length,
    );
    const weekly = body.split("### Weekly plan")[1]?.split(/^### /m)[0] ?? "";
    const rows = weekly
      .split("\n")
      .filter((line) => /^\|\s*\d{1,2}\s*\|/.test(line));
    const weeks = rows.map((row) => {
      const cells = row
        .split("|")
        .slice(1, -1)
        .map((t) => t.trim());
      const week = Number(cells[0]);
      return {
        id: `s${si + 1}-w${week}`,
        semester: si + 1,
        week,
        title: cells[1]?.split(";")[0]?.replace(/\*\*/g, "") || "Study week",
        focus: cells[1] || "",
        practice: cells[2] || "",
        evidence: cells[3] || "",
      };
    });
    return { ...semesters[si], number: si + 1, weeks };
  });
}
