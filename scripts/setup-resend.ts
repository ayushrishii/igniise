import { Resend } from "resend";

if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY is required.");
const resend = new Resend(process.env.RESEND_API_KEY);
const required = [
  {
    key: "RESEND_RESEARCH_TOPIC_ID",
    name: "Research & Investigations",
    description:
      "Research memos, investigation updates, thesis changes, and verdicts.",
  },
  {
    key: "RESEND_SOVEREIGN_TOPIC_ID",
    name: "Sovereign Builder",
    description: "Essays on judgment, trust, career capital, and ownership.",
  },
];

const existing = await resend.topics.list();
if (existing.error) throw new Error(existing.error.message);

for (const topic of required) {
  const found = existing.data.data.find(
    (item) => item.name.toLowerCase() === topic.name.toLowerCase(),
  );
  const id =
    found?.id ??
    (await resend.topics
      .create({
        name: topic.name,
        description: topic.description,
        defaultSubscription: "opt_out",
        visibility: "public",
      })
      .then(({ data, error }) => {
        if (error) throw new Error(error.message);
        return data.id;
      }));
  console.log(`${topic.key}=${id}`);
}
