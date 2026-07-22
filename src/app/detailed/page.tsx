import { Liveboard } from "@/components/liveboard/liveboard";

interface PageDetailedProps {
  searchParams: Promise<{ state?: string }>;
}

const PageDetailed = async ({ searchParams }: PageDetailedProps) => {
  const { state } = await searchParams;

  if (!state) return <div>Must pass a state filter</div>;

  return (
    <Liveboard
      lb="detailed"
      filters={{
        filter: {
          column: "state",
          oper: "EQ",
          values: [state],
        },
      }}
    />
  );
};

export default PageDetailed;
