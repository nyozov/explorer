import { Button, Input, Label, ListBox, Select, Form } from "@heroui/react";
import { useState } from "react";
type FormData = {
  value: string;
  language: { key: number | null; name: string } | null;
  framework: string;
  difficulty: { key: number | null; name: string } | null;
};
export default function SearchInput() {
  const [formData, setFormData] = useState<FormData>({
    value: "",
    language: null,
    framework: "",
    difficulty: null,
  });

  const languages = ["Ruby", "Javascript", "Typescript"];
  const difficulties = ["Beginner", "Medium", "Advanced"];
  const [data, setData] = useState([]);

  const fetchIssues = async () => {
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    const dateStr = threeMonthsAgo.toISOString().split("T")[0];

    const labelMap: Record<string, string> = {
      Beginner: "good+first+issue",
      Medium: "help+wanted",
      Advanced: "help+wanted",
    };

    const url =
      `https://api.github.com/search/issues?q=` +
      `label:"${labelMap[formData.difficulty?.name ?? "Beginner"]}"` +
      `+${encodeURIComponent(formData.value)}` +
      `+language:${formData.language?.name.toLowerCase()}` +
      `+state:open+is:issue+no:assignee` +
      `+updated:>${dateStr}` +
      `&sort=updated&order=desc&per_page=20`;

    try {
      const response = await fetch(url);
      const responseData = await response.json();
      console.log(responseData)
      setData(responseData.items ?? []);
    } catch (error) {
      console.error("Failed to fetch", error);
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      value: e.target.value,
    }));
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetchIssues();
  };
  return (
    <>
      <Form onSubmit={handleSubmit}>
        <Input
          required
          value={formData.value}
          onChange={handleInput}
          aria-label="Name"
          className="w-64"
          placeholder="Good first issue.."
        />
        <Select
          isRequired
          className="w-full"
          placeholder="Select one"
          value={formData.language?.key ?? null}
          onChange={(value) =>
            setFormData((prev) => ({
              ...prev,
              language: {
                key: value as number,
                name: languages[value as number],
              },
            }))
          }
        >
          <Label>State</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              {languages.map((language, index) => (
                <ListBox.Item id={index} textValue={language}>
                  {language}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>
        <Select
          isRequired
          className="w-full"
          placeholder="Select one"
          value={formData.difficulty?.key ?? null}
          onChange={(value) =>
            setFormData((prev) => ({
              ...prev,
              difficulty: {
                key: value as number,
                name: difficulties[value as number],
              },
            }))
          }
        >
          <Label>State</Label>
          <Select.Trigger>
            <Select.Value />
            <Select.Indicator />
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              {difficulties.map((difficulty, index) => (
                <ListBox.Item id={index} textValue={difficulty}>
                  {difficulty}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>
        <Button type="submit" className="w-full mt-6">
          Search
        </Button>
      </Form>

      <div>{JSON.stringify(formData)}</div>
    </>
  );
}
